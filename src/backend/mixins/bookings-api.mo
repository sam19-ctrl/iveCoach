import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import BookingLib "../lib/bookings";
import BookingTypes "../types/bookings";

mixin (
  accessControlState : AccessControl.AccessControlState,
  bookings : List.List<BookingTypes.BookingInternal>,
  commission : { var percent : Nat },
) {
  /// Student creates a booking; returns bookingId
  public shared ({ caller }) func createBooking(input : BookingTypes.BookingInput) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create a booking");
    };
    let id = BookingLib.createBooking(
      bookings,
      bookings.size(),
      input,
      caller,
      input.priceInCents,
      commission.percent,
      Time.now(),
    );
    id;
  };

  /// Get a single booking (student or instructor or admin)
  public query ({ caller }) func getBooking(bookingId : Nat) : async ?BookingTypes.Booking {
    switch (BookingLib.getBookingInternal(bookings, bookingId)) {
      case null null;
      case (?b) {
        if (
          b.studentPrincipal == caller
            or b.instructorPrincipal == caller
            or AccessControl.hasPermission(accessControlState, caller, #admin)
        ) {
          ?BookingLib.toPublic(b);
        } else {
          Runtime.trap("Unauthorized: Cannot view this booking");
        };
      };
    };
  };

  /// Get all bookings for the calling student
  public query ({ caller }) func getMyBookingsAsStudent() : async [BookingTypes.Booking] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BookingLib.getBookingsByStudent(bookings, caller);
  };

  /// Get all bookings for the calling instructor
  public query ({ caller }) func getMyBookingsAsInstructor() : async [BookingTypes.Booking] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BookingLib.getBookingsByInstructor(bookings, caller);
  };

  /// Update payment status (called after Stripe webhook / session check)
  public shared ({ caller }) func confirmBookingPayment(bookingId : Nat, stripeSessionId : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let booking = switch (BookingLib.getBookingInternal(bookings, bookingId)) {
      case (?b) b;
      case null { Runtime.trap("Booking not found") };
    };
    if (booking.studentPrincipal != caller and not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Not your booking");
    };
    BookingLib.updatePaymentStatus(bookings, bookingId, #paid, ?stripeSessionId);
  };

  /// Student or instructor cancels a booking
  public shared ({ caller }) func cancelBooking(bookingId : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let booking = switch (BookingLib.getBookingInternal(bookings, bookingId)) {
      case (?b) b;
      case null { Runtime.trap("Booking not found") };
    };
    if (
      booking.studentPrincipal != caller
        and booking.instructorPrincipal != caller
        and not AccessControl.hasPermission(accessControlState, caller, #admin)
    ) {
      Runtime.trap("Unauthorized: Cannot cancel this booking");
    };
    BookingLib.updateBookingStatus(bookings, bookingId, #cancelled, "");
  };

  /// Instructor marks booking as completed and adds session notes
  public shared ({ caller }) func completeBooking(bookingId : Nat, sessionNotes : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let booking = switch (BookingLib.getBookingInternal(bookings, bookingId)) {
      case (?b) b;
      case null { Runtime.trap("Booking not found") };
    };
    if (booking.instructorPrincipal != caller and not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only the instructor can complete a booking");
    };
    BookingLib.updateBookingStatus(bookings, bookingId, #completed, sessionNotes);
  };

  /// Admin: list all bookings
  public query ({ caller }) func listAllBookings() : async [BookingTypes.Booking] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can list all bookings");
    };
    bookings
      .map<BookingTypes.BookingInternal, BookingTypes.Booking>(func(b) { BookingLib.toPublic(b) })
      .toArray();
  };

  /// Admin: get platform commission percentage
  public query func getCommissionPercent() : async Nat {
    commission.percent;
  };

  /// Admin: set platform commission percentage
  public shared ({ caller }) func setCommissionPercent(percent : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can adjust commission");
    };
    commission.percent := percent;
  };
};
