import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import InstructorLib "../lib/instructors";
import InstructorTypes "../types/instructors";

mixin (
  accessControlState : AccessControl.AccessControlState,
  instructorProfiles : Map.Map<Principal, InstructorTypes.InstructorProfileInternal>,
) {
  /// List all instructor profiles (public)
  public query func listInstructors() : async [InstructorTypes.InstructorProfile] {
    InstructorLib.listProfiles(instructorProfiles);
  };

  /// List instructors by category (public)
  public query func listInstructorsByCategory(category : InstructorTypes.InstructorCategory) : async [InstructorTypes.InstructorProfile] {
    InstructorLib.listByCategory(instructorProfiles, category);
  };

  /// Get one instructor's profile (public)
  public query func getInstructorProfile(principal : Principal) : async ?InstructorTypes.InstructorProfile {
    InstructorLib.getProfile(instructorProfiles, principal);
  };

  /// Save caller's instructor profile (tutor/coach only)
  public shared ({ caller }) func saveInstructorProfile(input : InstructorTypes.InstructorProfileInput) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create a profile");
    };
    InstructorLib.upsertProfile(instructorProfiles, caller, input, Time.now());
  };

  /// Get caller's own instructor profile
  public query ({ caller }) func getMyInstructorProfile() : async ?InstructorTypes.InstructorProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    InstructorLib.getProfile(instructorProfiles, caller);
  };

  /// Admin: approve or reject an instructor (sets verification status)
  public shared ({ caller }) func reviewInstructorVerification(
    instructorPrincipal : Principal,
    status : InstructorTypes.VerificationStatus,
    notes : Text,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can review verifications");
    };
    InstructorLib.setVerification(instructorProfiles, instructorPrincipal, status, notes);
  };
};
