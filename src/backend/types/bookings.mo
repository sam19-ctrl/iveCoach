module {
  public type SessionMode = {
    #online;
    #offline;
  };

  public type PaymentStatus = {
    #pending;
    #paid;
    #refunded;
  };

  public type BookingStatus = {
    #upcoming;
    #completed;
    #cancelled;
  };

  public type AvailabilitySlotInternal = {
    id : Nat;
    instructorPrincipal : Principal;
    var dayOfWeek : Nat; // 0=Sunday ... 6=Saturday
    var startHour : Nat;
    var startMinute : Nat;
    var endHour : Nat;
    var endMinute : Nat;
    var isActive : Bool;
  };

  public type AvailabilitySlot = {
    id : Nat;
    instructorPrincipal : Principal;
    dayOfWeek : Nat;
    startHour : Nat;
    startMinute : Nat;
    endHour : Nat;
    endMinute : Nat;
    isActive : Bool;
  };

  public type BookingInternal = {
    id : Nat;
    studentPrincipal : Principal;
    instructorPrincipal : Principal;
    slotId : Nat;
    sessionDate : Int; // Timestamp in nanoseconds
    sessionMode : SessionMode;
    priceInCents : Nat;
    var paymentStatus : PaymentStatus;
    var bookingStatus : BookingStatus;
    var stripeSessionId : ?Text;
    var sessionNotes : Text;
    var commissionPercent : Nat; // e.g. 10 for 10%
    createdAt : Int;
  };

  public type Booking = {
    id : Nat;
    studentPrincipal : Principal;
    instructorPrincipal : Principal;
    slotId : Nat;
    sessionDate : Int;
    sessionMode : SessionMode;
    priceInCents : Nat;
    paymentStatus : PaymentStatus;
    bookingStatus : BookingStatus;
    stripeSessionId : ?Text;
    sessionNotes : Text;
    commissionPercent : Nat;
    createdAt : Int;
  };

  public type BookingInput = {
    instructorPrincipal : Principal;
    slotId : Nat;
    sessionDate : Int;
    sessionMode : SessionMode;
    priceInCents : Nat;
  };
};
