import { useCallback, useEffect, useRef, useState } from "react";

// ── In-memory signaling store (mock backend) ───────────────────────────────
type Signal = {
  type: "offer" | "answer" | "ice";
  payload: string;
  from: "student" | "instructor";
  roomId: string;
  ts: number;
};

const signalStore = new Map<string, Signal[]>();

function storeSignal(signal: Signal) {
  const key = signal.roomId;
  const existing = signalStore.get(key) ?? [];
  signalStore.set(key, [...existing, signal]);
}

function pollSignals(roomId: string, since: number): Signal[] {
  return (signalStore.get(roomId) ?? []).filter((s) => s.ts > since);
}

// ── Types ─────────────────────────────────────────────────────────────────────
export type ConnectionState =
  | "idle"
  | "connecting"
  | "waiting"
  | "connected"
  | "reconnecting"
  | "ended";

export interface VideoSessionState {
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  connectionState: ConnectionState;
  isAudioMuted: boolean;
  isVideoOff: boolean;
  isScreenSharing: boolean;
  isWaiting: boolean;
  elapsedSeconds: number;
  toggleAudio: () => void;
  toggleVideo: () => void;
  toggleScreenShare: () => Promise<void>;
  endCall: () => void;
}

// ── ICE servers ───────────────────────────────────────────────────────────────
const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
];

// ── Hook ──────────────────────────────────────────────────────────────────────
export function useVideoSession(
  bookingId: string,
  userRole: "student" | "instructor",
): VideoSessionState {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("idle");
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastPollTs = useRef<number>(Date.now());
  const isInitialized = useRef(false);
  const connectedAt = useRef<number | null>(null);

  const roomId = `room-${bookingId}`;
  const isHost = userRole === "instructor";

  const cleanup = useCallback(() => {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    if (localStreamRef.current) {
      for (const track of localStreamRef.current.getTracks()) track.stop();
      localStreamRef.current = null;
    }
    if (screenStreamRef.current) {
      for (const track of screenStreamRef.current.getTracks()) track.stop();
      screenStreamRef.current = null;
    }
  }, []);

  const sendSignal = useCallback(
    (type: Signal["type"], payload: string) => {
      storeSignal({ type, payload, from: userRole, roomId, ts: Date.now() });
    },
    [userRole, roomId],
  );

  const createPeerConnection = useCallback(
    (stream: MediaStream): RTCPeerConnection => {
      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });

      for (const track of stream.getTracks()) {
        pc.addTrack(track, stream);
      }

      const remote = new MediaStream();
      pc.ontrack = (event) => {
        remote.addTrack(event.track);
        setRemoteStream(remote);
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          sendSignal("ice", JSON.stringify(event.candidate));
        }
      };

      pc.onconnectionstatechange = () => {
        const state = pc.connectionState;
        if (state === "connected") {
          setConnectionState("connected");
          if (!connectedAt.current) {
            connectedAt.current = Date.now();
            timerIntervalRef.current = setInterval(() => {
              if (connectedAt.current) {
                setElapsedSeconds(
                  Math.floor((Date.now() - connectedAt.current) / 1000),
                );
              }
            }, 1000);
          }
        } else if (state === "disconnected" || state === "failed") {
          setConnectionState("reconnecting");
        }
      };

      return pc;
    },
    [sendSignal],
  );

  const processPendingSignals = useCallback(
    async (pc: RTCPeerConnection) => {
      const signals = pollSignals(roomId, lastPollTs.current);
      if (signals.length === 0) return;
      lastPollTs.current = Date.now();

      for (const sig of signals) {
        if (sig.from === userRole) continue; // skip own signals
        try {
          if (sig.type === "offer" && !isHost) {
            await pc.setRemoteDescription(
              new RTCSessionDescription(
                JSON.parse(sig.payload) as RTCSessionDescriptionInit,
              ),
            );
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            sendSignal("answer", JSON.stringify(answer));
            setConnectionState("connecting");
          } else if (sig.type === "answer" && isHost) {
            if (pc.signalingState === "have-local-offer") {
              await pc.setRemoteDescription(
                new RTCSessionDescription(
                  JSON.parse(sig.payload) as RTCSessionDescriptionInit,
                ),
              );
            }
          } else if (sig.type === "ice") {
            if (pc.remoteDescription) {
              await pc.addIceCandidate(
                new RTCIceCandidate(
                  JSON.parse(sig.payload) as RTCIceCandidateInit,
                ),
              );
            }
          }
        } catch {
          // Signal processing error — ignore and continue
        }
      }
    },
    [roomId, userRole, isHost, sendSignal],
  );

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    async function init() {
      setConnectionState("connecting");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        localStreamRef.current = stream;
        setLocalStream(stream);

        const pc = createPeerConnection(stream);
        pcRef.current = pc;

        if (isHost) {
          // Instructor creates offer and waits for student
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          sendSignal("offer", JSON.stringify(offer));
        }

        setConnectionState("waiting");

        // Poll for signals every 2 seconds
        lastPollTs.current = Date.now() - 5000; // look back 5s on start
        pollIntervalRef.current = setInterval(async () => {
          if (pcRef.current) {
            await processPendingSignals(pcRef.current);
          }
        }, 2000);
      } catch {
        setConnectionState("ended");
      }
    }

    void init();
    return cleanup;
  }, [
    isHost,
    createPeerConnection,
    sendSignal,
    processPendingSignals,
    cleanup,
  ]);

  const toggleAudio = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    for (const track of stream.getAudioTracks()) {
      track.enabled = !track.enabled;
    }
    setIsAudioMuted((prev) => !prev);
  }, []);

  const toggleVideo = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    for (const track of stream.getVideoTracks()) {
      track.enabled = !track.enabled;
    }
    setIsVideoOff((prev) => !prev);
  }, []);

  const toggleScreenShare = useCallback(async () => {
    const pc = pcRef.current;
    const localSt = localStreamRef.current;
    if (!pc || !localSt) return;

    if (isScreenSharing) {
      // Stop screen share, restore camera
      if (screenStreamRef.current) {
        for (const track of screenStreamRef.current.getTracks()) track.stop();
        screenStreamRef.current = null;
      }
      const camTrack = localSt.getVideoTracks()[0];
      if (camTrack) {
        const sender = pc.getSenders().find((s) => s.track?.kind === "video");
        if (sender) await sender.replaceTrack(camTrack);
      }
      setIsScreenSharing(false);
    } else {
      try {
        const screen = await navigator.mediaDevices.getDisplayMedia({
          video: true,
        });
        screenStreamRef.current = screen;
        const screenTrack = screen.getVideoTracks()[0];
        const sender = pc.getSenders().find((s) => s.track?.kind === "video");
        if (sender && screenTrack) {
          await sender.replaceTrack(screenTrack);
        }
        screenTrack.onended = () => {
          setIsScreenSharing(false);
        };
        setIsScreenSharing(true);
      } catch {
        // Screen share cancelled or denied
      }
    }
  }, [isScreenSharing]);

  const endCall = useCallback(() => {
    cleanup();
    setConnectionState("ended");
    setLocalStream(null);
    setRemoteStream(null);
  }, [cleanup]);

  return {
    localStream,
    remoteStream,
    connectionState,
    isAudioMuted,
    isVideoOff,
    isScreenSharing,
    isWaiting:
      connectionState === "waiting" || connectionState === "connecting",
    elapsedSeconds,
    toggleAudio,
    toggleVideo,
    toggleScreenShare,
    endCall,
  };
}
