import { useVideoSession } from "@/hooks/use-video-session";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Mic,
  MicOff,
  Monitor,
  MonitorOff,
  PhoneOff,
  Video,
  VideoOff,
  Wifi,
  WifiOff,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ── Video tile ────────────────────────────────────────────────────────────────
function VideoTile({
  stream,
  muted = false,
  label,
  avatarInitials,
  noVideo,
  className = "",
}: {
  stream: MediaStream | null;
  muted?: boolean;
  label: string;
  avatarInitials: string;
  noVideo: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl flex items-center justify-center ${
        noVideo || !stream ? "bg-[oklch(0.18_0.12_280)]" : "bg-black"
      } ${className}`}
    >
      {stream && !noVideo ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={muted}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl text-white"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.22 260), oklch(0.38 0.18 280))",
            }}
          >
            {avatarInitials}
          </div>
          <span className="text-xs text-white/60">
            {noVideo ? "Camera off" : "Connecting..."}
          </span>
        </div>
      )}
      {/* Label chip */}
      <div className="absolute bottom-2.5 left-2.5">
        <span className="text-xs font-medium text-white/90 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">
          {label}
        </span>
      </div>
    </div>
  );
}

// ── Connection banner ─────────────────────────────────────────────────────────
function ConnectionBanner({
  state,
}: {
  state:
    | "idle"
    | "connecting"
    | "waiting"
    | "connected"
    | "reconnecting"
    | "ended";
}) {
  const map = {
    idle: { label: "Initialising...", color: "bg-white/10", pulse: true },
    connecting: {
      label: "Connecting...",
      color: "bg-amber-500/80",
      pulse: true,
    },
    waiting: {
      label: "Waiting for participant...",
      color: "bg-blue-500/80",
      pulse: true,
    },
    connected: { label: "Connected", color: "bg-emerald-500/80", pulse: false },
    reconnecting: {
      label: "Reconnecting...",
      color: "bg-amber-500/80",
      pulse: true,
    },
    ended: { label: "Call ended", color: "bg-destructive/80", pulse: false },
  };
  const c = map[state];
  return (
    <div
      className={`flex items-center gap-1.5 text-xs font-medium text-white px-2.5 py-1 rounded-full ${
        c.color
      } backdrop-blur-sm`}
    >
      {state === "connected" ? (
        <Wifi className="w-3 h-3" />
      ) : state === "ended" ? (
        <WifiOff className="w-3 h-3" />
      ) : (
        <span
          className={`w-2 h-2 rounded-full bg-white ${
            c.pulse ? "animate-pulse" : ""
          }`}
        />
      )}
      {c.label}
    </div>
  );
}

// ── Waiting room overlay ──────────────────────────────────────────────────────
function WaitingRoom({
  participantName,
  initials,
  userRole,
}: {
  participantName: string;
  initials: string;
  userRole: "student" | "instructor";
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
    >
      <div className="flex flex-col items-center gap-5 text-center px-6">
        {/* Pulsing avatar ring */}
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.22 260), oklch(0.38 0.18 280))",
            }}
          />
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center font-bold text-3xl text-white relative"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.22 260), oklch(0.38 0.18 280))",
            }}
          >
            {initials}
          </div>
        </div>
        <div>
          <p className="text-white font-semibold text-lg">{participantName}</p>
          <p className="text-white/60 text-sm mt-1">
            {userRole === "instructor"
              ? "Waiting for your student to join..."
              : "Waiting for your coach to join..."}
          </p>
        </div>
        {/* Animated dots */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-white/60"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 1.2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ── Control button ────────────────────────────────────────────────────────────
function ControlBtn({
  onClick,
  active,
  danger = false,
  icon: Icon,
  label,
  ocid,
}: {
  onClick: () => void;
  active: boolean;
  danger?: boolean;
  icon: React.ElementType;
  label: string;
  ocid: string;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      data-ocid={ocid}
      aria-label={label}
      className="flex flex-col items-center gap-1.5 group"
    >
      <div
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-lg ${
          danger
            ? "bg-red-600 hover:bg-red-500"
            : active
              ? "bg-white/10 hover:bg-white/20 border border-white/20"
              : "bg-white/20 hover:bg-white/30"
        }`}
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </div>
      <span className="text-xs text-white/60 group-hover:text-white/90 transition-colors">
        {label}
      </span>
    </motion.button>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function VideoSessionPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const params = useParams({ strict: false }) as any;
  const bookingId: string = params?.bookingId ?? "demo";
  const navigate = useNavigate();

  // In a real flow, role comes from auth context. Default to student for demo.
  // Using array to prevent TypeScript from narrowing the literal type
  const roles: Array<"student" | "instructor"> = ["student", "instructor"];
  const userRole = roles[0];
  const participantName =
    userRole === "student" ? "Rajesh Kumar" : "Aryan Kapoor";
  const initials = userRole === "student" ? "RK" : "AK";
  const myInitials = userRole === "student" ? "AK" : "RK";

  const {
    localStream,
    remoteStream,
    connectionState,
    isAudioMuted,
    isVideoOff,
    isScreenSharing,
    isWaiting,
    elapsedSeconds,
    toggleAudio,
    toggleVideo,
    toggleScreenShare,
    endCall,
  } = useVideoSession(bookingId, userRole);

  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const [callEnded, setCallEnded] = useState(false);

  // Navigate away after call ends
  useEffect(() => {
    if (connectionState === "ended" && callEnded) {
      const dest =
        userRole === "instructor" ? "/coach-dashboard" : "/my-sessions";
      const timeout = setTimeout(() => {
        void navigate({ to: dest as "/coach-dashboard" });
      }, 2500);
      return () => clearTimeout(timeout);
    }
  }, [connectionState, callEnded, navigate, userRole]);

  const handleEndCall = useCallback(() => {
    endCall();
    setCallEnded(true);
    setShowEndConfirm(false);
  }, [endCall]);

  return (
    <div
      className="fixed inset-0 flex flex-col overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.28 0.2 260), oklch(0.18 0.12 280))",
      }}
      data-ocid="video_session.page"
    >
      {/* Radial accent overlays */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 20% 20%, oklch(0.35 0.18 260 / 0.25), transparent), radial-gradient(ellipse 60% 60% at 80% 80%, oklch(0.28 0.22 300 / 0.2), transparent)",
        }}
      />

      {/* ── Top bar ──────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10"
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.62 0.22 260), oklch(0.52 0.18 280))",
            }}
          >
            <Video className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-white text-sm hidden sm:block">
            LiveCoach Session
          </span>
        </div>

        {/* Center: session info */}
        <div className="flex flex-col items-center">
          <span className="text-white font-semibold text-sm">
            {participantName}
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <ConnectionBanner state={connectionState} />
            {connectionState === "connected" && (
              <span className="text-white/60 text-xs font-mono">
                {formatDuration(elapsedSeconds)}
              </span>
            )}
          </div>
        </div>

        {/* Right: booking ID */}
        <div className="text-white/40 text-xs font-mono hidden sm:block">
          #{bookingId.slice(0, 8)}
        </div>
      </motion.div>

      {/* ── Video area ───────────────────────────────────────────────── */}
      <div className="relative flex-1 min-h-0 p-3 sm:p-4">
        {/* Remote (main) video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full h-full rounded-2xl overflow-hidden shadow-2xl"
        >
          <VideoTile
            stream={remoteStream}
            muted={false}
            label={participantName}
            avatarInitials={initials}
            noVideo={false}
            className="w-full h-full"
          />
        </motion.div>

        {/* Waiting room overlay */}
        <AnimatePresence>
          {isWaiting && (
            <WaitingRoom
              participantName={participantName}
              initials={initials}
              userRole={userRole}
            />
          )}
        </AnimatePresence>

        {/* Local (PiP) video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 16, y: 16 }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="absolute bottom-6 right-6 w-32 h-24 sm:w-44 sm:h-32 md:w-52 md:h-36 rounded-xl overflow-hidden shadow-2xl border-2 border-white/20 z-10"
          data-ocid="video_session.local_video"
        >
          <VideoTile
            stream={localStream}
            muted={true}
            label="You"
            avatarInitials={myInitials}
            noVideo={isVideoOff}
            className="w-full h-full"
          />
        </motion.div>

        {/* Call Ended overlay */}
        <AnimatePresence>
          {callEnded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center z-30 rounded-2xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.18 0.12 280 / 0.95), oklch(0.12 0.08 260 / 0.95))",
              }}
            >
              <div className="text-center">
                <PhoneOff className="w-12 h-12 text-white/60 mx-auto mb-4" />
                <p className="text-white text-xl font-bold mb-1">Call Ended</p>
                <p className="text-white/60 text-sm">
                  Duration: {formatDuration(elapsedSeconds)}
                </p>
                <p className="text-white/40 text-xs mt-3">
                  Redirecting you back...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Controls bar ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="relative z-20 flex items-center justify-center gap-4 sm:gap-6 px-4 py-4 sm:py-5 border-t border-white/10"
        data-ocid="video_session.controls"
      >
        <ControlBtn
          onClick={toggleAudio}
          active={isAudioMuted}
          icon={isAudioMuted ? MicOff : Mic}
          label={isAudioMuted ? "Unmute" : "Mute"}
          ocid="video_session.mute_button"
        />
        <ControlBtn
          onClick={toggleVideo}
          active={isVideoOff}
          icon={isVideoOff ? VideoOff : Video}
          label={isVideoOff ? "Start Video" : "Stop Video"}
          ocid="video_session.video_button"
        />
        <ControlBtn
          onClick={() => void toggleScreenShare()}
          active={isScreenSharing}
          icon={isScreenSharing ? MonitorOff : Monitor}
          label={isScreenSharing ? "Stop Share" : "Share Screen"}
          ocid="video_session.share_button"
        />
        {/* End call */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setShowEndConfirm(true)}
          data-ocid="video_session.end_call_button"
          aria-label="End call"
          className="flex flex-col items-center gap-1.5 group"
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-red-600 hover:bg-red-500 transition-all duration-200 shadow-xl">
            <PhoneOff className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </div>
          <span className="text-xs text-white/60 group-hover:text-white/90 transition-colors">
            End Call
          </span>
        </motion.button>
      </motion.div>

      {/* ── End call confirm dialog ───────────────────────────────────── */}
      <AnimatePresence>
        {showEndConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.65)" }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-white/10"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.22 0.14 260), oklch(0.18 0.10 280))",
              }}
              data-ocid="video_session.end_confirm_dialog"
            >
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-red-600/20 flex items-center justify-center mx-auto mb-4">
                  <PhoneOff className="w-7 h-7 text-red-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">
                  End this session?
                </h3>
                <p className="text-white/60 text-sm mb-6">
                  The session will end for both participants.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowEndConfirm(false)}
                    data-ocid="video_session.end_cancel_button"
                    className="flex-1 py-2.5 rounded-xl border border-white/20 text-white/80 hover:bg-white/10 transition-all duration-200 text-sm font-medium"
                  >
                    Stay in Call
                  </button>
                  <button
                    type="button"
                    onClick={handleEndCall}
                    data-ocid="video_session.end_confirm_button"
                    className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-all duration-200"
                  >
                    End Call
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
