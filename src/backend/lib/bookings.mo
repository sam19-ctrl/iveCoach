import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/bookings";

module {
  public func createBooking(
    bookings : List.List<Types.BookingInternal>,
    nextId : Nat,
    input : Types.BookingInput,
    studentPrincipal : Principal,
    priceInCents : Nat,
    commissionPercent : Nat,
    now : Int,
  ) : Nat {
    // Double-booking prevention: same slot + same date cannot be booked twice
    let existing = bookings.find(
      func(b) {
        b.slotId == input.slotId
          and b.sessionDate == input.sessionDate
          and b.bookingStatus != #cancelled
      }
    );
    switch (existing) {
      case (?_) { Runtime.trap("Slot already booked for this date") };
      case null {};
    };
    let booking : Types.BookingInternal = {
      id = nextId;
      studentPrincipal;
      instructorPrincipal = input.instructorPrincipal;
      slotId = input.slotId;
      sessionDate = input.sessionDate;
      sessionMode = input.sessionMode;
      priceInCents;
      var paymentStatus = #pending;
      var bookingStatus = #upcoming;
      var stripeSessionId = null;
      var sessionNotes = "";
      var commissionPercent;
      createdAt = now;
    };
    bookings.add(booking);
    nextId;
  };

  public func getBooking(
    bookings : List.List<Types.BookingInternal>,
    bookingId : Nat,
  ) : ?Types.Booking {
    switch (bookings.find(func(b) { b.id == bookingId })) {
      case (?b) ?toPublic(b);
      case null null;
    };
  };

  public func getBookingInternal(
    bookings : List.List<Types.BookingInternal>,
    bookingId : Nat,
  ) : ?Types.BookingInternal {
    bookings.find(func(b) { b.id == bookingId });
  };

  public func getBookingsByStudent(
    bookings : List.List<Types.BookingInternal>,
    studentPrincipal : Principal,
  ) : [Types.Booking] {
    bookings
      .filter(func(b) { b.studentPrincipal == studentPrincipal })
      .map<Types.BookingInternal, Types.Booking>(func(b) { toPublic(b) })
      .toArray();
  };

  public func getBookingsByInstructor(
    bookings : List.List<Types.BookingInternal>,
    instructorPrincipal : Principal,
  ) : [Types.Booking] {
    bookings
      .filter(func(b) { b.instructorPrincipal == instructorPrincipal })
      .map<Types.BookingInternal, Types.Booking>(func(b) { toPublic(b) })
      .toArray();
  };

  public func updatePaymentStatus(
    bookings : List.List<Types.BookingInternal>,
    bookingId : Nat,
    paymentStatus : Types.PaymentStatus,
    stripeSessionId : ?Text,
  ) : () {
    let booking = switch (bookings.find(func(b) { b.id == bookingId })) {
      case (?b) b;
      case null { Runtime.trap("Booking not found") };
    };
    booking.paymentStatus := paymentStatus;
    switch (stripeSessionId) {
      case (?sid) { booking.stripeSessionId := ?sid };
      case null {};
    };
  };

  public func updateBookingStatus(
    bookings : List.List<Types.BookingInternal>,
    bookingId : Nat,
    bookingStatus : Types.BookingStatus,
    notes : Text,
  ) : () {
    let booking = switch (bookings.find(func(b) { b.id == bookingId })) {
      case (?b) b;
      case null { Runtime.trap("Booking not found") };
    };
    booking.bookingStatus := bookingStatus;
    if (notes != "") {
      booking.sessionNotes := notes;
    };
  };

  public func toPublic(internal : Types.BookingInternal) : Types.Booking {
    {
      id = internal.id;
      studentPrincipal = internal.studentPrincipal;
      instructorPrincipal = internal.instructorPrincipal;
      slotId = internal.slotId;
      sessionDate = internal.sessionDate;
      sessionMode = internal.sessionMode;
      priceInCents = internal.priceInCents;
      paymentStatus = internal.paymentStatus;
      bookingStatus = internal.bookingStatus;
      stripeSessionId = internal.stripeSessionId;
      sessionNotes = internal.sessionNotes;
      commissionPercent = internal.commissionPercent;
      createdAt = internal.createdAt;
    };
  };
};
