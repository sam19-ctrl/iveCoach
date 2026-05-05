import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import BookingTypes "../types/bookings";
import VideoTypes "../types/video";
import VideoLib "../lib/video";

mixin (
  accessControlState : AccessControl.AccessControlState,
  bookings : List.List<BookingTypes.BookingInternal>,
  videoRooms : List.List<VideoTypes.VideoSessionRoomInternal>,
) {
  /// Create (or retrieve existing) video room for a confirmed online booking.
  /// Both instructor and student can call this — first caller initialises the room.
  public shared ({ caller }) func createVideoRoom(bookingId : Nat) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let booking = switch (bookings.find(func(b) { b.id == bookingId })) {
      case (?b) b;
      case null { Runtime.trap("Booking not found") };
    };
    if (caller != booking.studentPrincipal and caller != booking.instructorPrincipal) {
      Runtime.trap("Unauthorized: Not a participant of this booking");
    };
    if (booking.sessionMode != #online) {
      Runtime.trap("Video rooms are only available for online sessions");
    };
    if (booking.paymentStatus != #paid) {
      Runtime.trap("Booking has not been paid");
    };
    VideoLib.createRoom(
      videoRooms,
      bookingId.toText(),
      bookingId,
      booking.instructorPrincipal,
      booking.studentPrincipal,
    );
  };

  /// Retrieve video room details by bookingId.
  public query ({ caller }) func getVideoRoom(bookingId : Nat) : async ?VideoTypes.VideoSessionRoom {
    let bookingIdText = bookingId.toText();
    let room = VideoLib.getRoomByBookingId(videoRooms, bookingIdText);
    switch (room) {
      case null null;
      case (?r) {
        if (caller != r.hostPrincipal and caller != r.participantPrincipal and not AccessControl.hasPermission(accessControlState, caller, #admin)) {
          Runtime.trap("Unauthorized: Not a participant of this room");
        };
        ?r;
      };
    };
  };

  /// Get video room by its short room code (for joining via shared link).
  public query ({ caller }) func getVideoRoomByCode(roomCode : Text) : async ?VideoTypes.VideoSessionRoom {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    VideoLib.getRoomByCode(videoRooms, roomCode);
  };

  /// Push a WebRTC signal (offer / answer / ICE candidate) into the room.
  public shared ({ caller }) func sendSignal(
    bookingId : Nat,
    signalType : Text,
    payload : Text,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    VideoLib.addSignal(
      videoRooms,
      bookingId.toText(),
      caller,
      signalType,
      payload,
      Time.now(),
    );
  };

  /// Poll for new signals after a given timestamp (nanoseconds).
  /// Each peer calls this every ~2 seconds to exchange WebRTC offer/answer/ICE.
  public query ({ caller }) func pollSignals(
    bookingId : Nat,
    afterTimestamp : Int,
  ) : async [VideoTypes.VideoSignal] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    VideoLib.pollSignals(videoRooms, bookingId.toText(), caller, afterTimestamp);
  };

  /// End the video session (either participant may call this).
  public shared ({ caller }) func endSession(bookingId : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    VideoLib.endRoom(videoRooms, bookingId.toText(), caller, Time.now());
  };
};
