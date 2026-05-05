import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Types "../types/video";

module {
  // ---------------------------------------------------------------------------
  // Room-code derivation
  // Produces a 6-char uppercase alphanumeric code from a Nat bookingId.
  // Uses a base-36 encoding of (bookingId * 1_000_003) mod 36^6 for variety.
  // ---------------------------------------------------------------------------
  let ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let BASE : Nat = 36;
  let CODE_LEN : Nat = 6;
  let MODULUS : Nat = 2_176_782_336; // 36^6

  func charAt(idx : Nat) : Char {
    let chars = ALPHABET.toArray();
    chars[idx];
  };

  public func deriveRoomCode(bookingId : Nat) : Text {
    var n = (bookingId * 1_000_003 + 7) % MODULUS;
    var code = "";
    var i = 0;
    while (i < CODE_LEN) {
      code := Text.fromChar(charAt(n % BASE)) # code;
      n := n / BASE;
      i += 1;
    };
    code;
  };

  // ---------------------------------------------------------------------------
  // Room lifecycle
  // ---------------------------------------------------------------------------

  /// Create a new video room for a confirmed online booking.
  /// bookingIdNat is the Nat booking ID used to derive the room code.
  public func createRoom(
    rooms : List.List<Types.VideoSessionRoomInternal>,
    bookingId : Text,
    bookingIdNat : Nat,
    hostPrincipal : Principal,
    participantPrincipal : Principal,
  ) : Text {
    // Idempotent: if a room already exists for this bookingId return its code
    switch (rooms.find(func(r) { r.bookingId == bookingId })) {
      case (?existing) { return existing.roomCode };
      case null {};
    };
    let roomCode = deriveRoomCode(bookingIdNat);
    let room : Types.VideoSessionRoomInternal = {
      bookingId;
      roomCode;
      hostPrincipal;
      participantPrincipal;
      var status = #waiting;
      var startedAt = null;
      var endedAt = null;
      iceSignals = List.empty<Types.VideoSignal>();
    };
    rooms.add(room);
    roomCode;
  };

  /// Get room by bookingId.
  public func getRoomByBookingId(
    rooms : List.List<Types.VideoSessionRoomInternal>,
    bookingId : Text,
  ) : ?Types.VideoSessionRoom {
    switch (rooms.find(func(r) { r.bookingId == bookingId })) {
      case (?r) ?toPublic(r);
      case null null;
    };
  };

  /// Get room by roomCode (for joining via short code).
  public func getRoomByCode(
    rooms : List.List<Types.VideoSessionRoomInternal>,
    roomCode : Text,
  ) : ?Types.VideoSessionRoom {
    switch (rooms.find(func(r) { r.roomCode == roomCode })) {
      case (?r) ?toPublic(r);
      case null null;
    };
  };

  // ---------------------------------------------------------------------------
  // WebRTC signaling
  // ---------------------------------------------------------------------------

  /// Append a WebRTC signal (offer / answer / ICE candidate) to the room.
  public func addSignal(
    rooms : List.List<Types.VideoSessionRoomInternal>,
    bookingId : Text,
    fromPrincipal : Principal,
    signalType : Text,
    payload : Text,
    now : Int,
  ) : () {
    let room = switch (rooms.find(func(r) { r.bookingId == bookingId })) {
      case (?r) r;
      case null { Runtime.trap("Video room not found") };
    };
    if (room.status == #ended) {
      Runtime.trap("Session has already ended");
    };
    // Activate room on first signal if still waiting
    if (room.status == #waiting) {
      room.status := #active;
      room.startedAt := ?now;
    };
    let signal : Types.VideoSignal = {
      fromPrincipal;
      signalType;
      payload;
      timestamp = now;
    };
    room.iceSignals.add(signal);
  };

  /// Return all signals with timestamp > afterTimestamp for polling.
  /// Return all signals NOT from `callerPrincipal` with timestamp > afterTimestamp.
  /// This is the critical filter: each peer only receives signals from the OTHER party.
  public func pollSignals(
    rooms : List.List<Types.VideoSessionRoomInternal>,
    bookingId : Text,
    callerPrincipal : Principal,
    afterTimestamp : Int,
  ) : [Types.VideoSignal] {
    switch (rooms.find(func(r) { r.bookingId == bookingId })) {
      case null { [] };
      case (?room) {
        room.iceSignals
          .filter(func(s) {
            s.timestamp > afterTimestamp and s.fromPrincipal != callerPrincipal
          })
          .toArray();
      };
    };
  };

  /// Mark the room as ended.
  public func endRoom(
    rooms : List.List<Types.VideoSessionRoomInternal>,
    bookingId : Text,
    caller : Principal,
    now : Int,
  ) : () {
    let room = switch (rooms.find(func(r) { r.bookingId == bookingId })) {
      case (?r) r;
      case null { Runtime.trap("Video room not found") };
    };
    if (caller != room.hostPrincipal and caller != room.participantPrincipal) {
      Runtime.trap("Unauthorized: Not a participant of this room");
    };
    room.status := #ended;
    room.endedAt := ?now;
  };

  // ---------------------------------------------------------------------------
  // Projection
  // ---------------------------------------------------------------------------

  public func toPublic(r : Types.VideoSessionRoomInternal) : Types.VideoSessionRoom {
    {
      bookingId = r.bookingId;
      roomCode = r.roomCode;
      hostPrincipal = r.hostPrincipal;
      participantPrincipal = r.participantPrincipal;
      status = r.status;
      startedAt = r.startedAt;
      endedAt = r.endedAt;
    };
  };
};
