import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import AvailabilityLib "../lib/availability";
import BookingTypes "../types/bookings";

mixin (
  accessControlState : AccessControl.AccessControlState,
  availabilitySlots : List.List<BookingTypes.AvailabilitySlotInternal>,
) {
  /// Instructor adds an availability slot
  public shared ({ caller }) func addAvailabilitySlot(
    dayOfWeek : Nat,
    startHour : Nat,
    startMinute : Nat,
    endHour : Nat,
    endMinute : Nat,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to add availability");
    };
    let id = AvailabilityLib.addSlot(availabilitySlots, availabilitySlots.size(), caller, dayOfWeek, startHour, startMinute, endHour, endMinute);
    id;
  };

  /// Instructor updates an existing slot
  public shared ({ caller }) func updateAvailabilitySlot(
    slotId : Nat,
    dayOfWeek : Nat,
    startHour : Nat,
    startMinute : Nat,
    endHour : Nat,
    endMinute : Nat,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update availability");
    };
    let slot = switch (AvailabilityLib.getSlot(availabilitySlots, slotId)) {
      case (?s) s;
      case null { Runtime.trap("Slot not found") };
    };
    if (slot.instructorPrincipal != caller and not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Not your slot");
    };
    AvailabilityLib.updateSlot(availabilitySlots, slotId, dayOfWeek, startHour, startMinute, endHour, endMinute);
  };

  /// Instructor deactivates a slot
  public shared ({ caller }) func deactivateAvailabilitySlot(slotId : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to deactivate slot");
    };
    AvailabilityLib.deactivateSlot(availabilitySlots, slotId, caller);
  };

  /// Get availability slots for a given instructor (public)
  public query func getAvailabilitySlots(instructorPrincipal : Principal) : async [BookingTypes.AvailabilitySlot] {
    AvailabilityLib.getSlotsByInstructor(availabilitySlots, instructorPrincipal);
  };
};
