import List "mo:core/List";

module {
  /// Room status for a 2-way video session
  public type RoomStatus = {
    #waiting;  // room created, not yet both peers joined
    #active;   // both peers connected
    #ended;    // session ended
  };

  /// A single WebRTC signal (offer / answer / ICE candidate)
  public type VideoSignal = {
    fromPrincipal : Principal;
    signalType : Text; // "offer" | "answer" | "candidate"
    payload : Text;    // JSON-stringified SDP or ICE candidate
    timestamp : Int;
  };

  /// Internal mutable room record (not shared — contains mutable fields and List)
  public type VideoSessionRoomInternal = {
    bookingId : Text;
    roomCode : Text;           // 6-char alphanumeric derived from bookingId hash
    hostPrincipal : Principal; // instructor who owns the booking
    participantPrincipal : Principal; // student
    var status : RoomStatus;
    var startedAt : ?Int;
    var endedAt : ?Int;
    iceSignals : List.List<VideoSignal>;
  };

  /// Immutable public projection (shared-type safe)
  public type VideoSessionRoom = {
    bookingId : Text;
    roomCode : Text;
    hostPrincipal : Principal;
    participantPrincipal : Principal;
    status : RoomStatus;
    startedAt : ?Int;
    endedAt : ?Int;
  };
};
