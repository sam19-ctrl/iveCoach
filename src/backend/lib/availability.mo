import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/bookings";

module {
  public func addSlot(
    slots : List.List<Types.AvailabilitySlotInternal>,
    nextId : Nat,
    instructorPrincipal : Principal,
    dayOfWeek : Nat,
    startHour : Nat,
    startMinute : Nat,
    endHour : Nat,
    endMinute : Nat,
  ) : Nat {
    let slot : Types.AvailabilitySlotInternal = {
      id = nextId;
      instructorPrincipal;
      var dayOfWeek;
      var startHour;
      var startMinute;
      var endHour;
      var endMinute;
      var isActive = true;
    };
    slots.add(slot);
    nextId;
  };

  public func updateSlot(
    slots : List.List<Types.AvailabilitySlotInternal>,
    slotId : Nat,
    dayOfWeek : Nat,
    startHour : Nat,
    startMinute : Nat,
    endHour : Nat,
    endMinute : Nat,
  ) : () {
    let slot = switch (slots.find(func(s) { s.id == slotId })) {
      case (?s) s;
      case null { Runtime.trap("Slot not found") };
    };
    slot.dayOfWeek := dayOfWeek;
    slot.startHour := startHour;
    slot.startMinute := startMinute;
    slot.endHour := endHour;
    slot.endMinute := endMinute;
  };

  public func deactivateSlot(
    slots : List.List<Types.AvailabilitySlotInternal>,
    slotId : Nat,
    instructorPrincipal : Principal,
  ) : () {
    let slot = switch (slots.find(func(s) { s.id == slotId })) {
      case (?s) s;
      case null { Runtime.trap("Slot not found") };
    };
    if (slot.instructorPrincipal != instructorPrincipal) {
      Runtime.trap("Unauthorized: Not your slot");
    };
    slot.isActive := false;
  };

  public func getSlotsByInstructor(
    slots : List.List<Types.AvailabilitySlotInternal>,
    instructorPrincipal : Principal,
  ) : [Types.AvailabilitySlot] {
    slots
      .filter(func(s) { s.instructorPrincipal == instructorPrincipal and s.isActive })
      .map<Types.AvailabilitySlotInternal, Types.AvailabilitySlot>(func(s) { toPublic(s) })
      .toArray();
  };

  public func getSlot(
    slots : List.List<Types.AvailabilitySlotInternal>,
    slotId : Nat,
  ) : ?Types.AvailabilitySlotInternal {
    slots.find(func(s) { s.id == slotId });
  };

  public func toPublic(internal : Types.AvailabilitySlotInternal) : Types.AvailabilitySlot {
    {
      id = internal.id;
      instructorPrincipal = internal.instructorPrincipal;
      dayOfWeek = internal.dayOfWeek;
      startHour = internal.startHour;
      startMinute = internal.startMinute;
      endHour = internal.endHour;
      endMinute = internal.endMinute;
      isActive = internal.isActive;
    };
  };
};
