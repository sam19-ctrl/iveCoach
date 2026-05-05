import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import AuthLib "../lib/auth";
import UserTypes "../types/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Principal, AuthLib.UserProfileInternal>,
) {
  // -----------------------------------------------------------------------
  // Registration & self-service profile
  // -----------------------------------------------------------------------

  /// Check if caller is registered.
  public query ({ caller }) func isRegistered() : async Bool {
    switch (userProfiles.get(caller)) {
      case (?_) true;
      case null false;
    };
  };

  /// Register a new account. Returns the created profile or an error.
  public shared ({ caller }) func signUp(
    name : Text,
    email : Text,
    role : UserTypes.UserRole,
    bio : ?Text,
    phone : ?Text,
    city : ?Text,
  ) : async { #ok : UserTypes.UserProfile; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated to sign up");
    };
    let input : UserTypes.SignUpInput = { name; email; role; bio; phone; city };
    let ok = AuthLib.signUp(userProfiles, caller, input);
    if (not ok) {
      return #err("Already registered");
    };
    switch (AuthLib.getProfile(userProfiles, caller)) {
      case (?p) #ok(p);
      case null #err("Internal error");
    };
  };

  /// Returns the caller's own profile, or null if not yet set up.
  public query ({ caller }) func getMyProfile() : async ?UserTypes.UserProfile {
    AuthLib.getProfile(userProfiles, caller);
  };

  /// Partial update of caller's own profile fields.
  public shared ({ caller }) func updateMyProfile(
    name : ?Text,
    email : ?Text,
    bio : ?Text,
    phone : ?Text,
    city : ?Text,
  ) : async { #ok : UserTypes.UserProfile; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized");
    };
    switch (userProfiles.get(caller)) {
      case null { #err("Profile not found — call signUp first") };
      case (?p) {
        let input : UserTypes.UpdateProfileInput = {
          name; email; bio; phone; city; photo = null;
        };
        AuthLib.applyUpdate(p, input);
        switch (AuthLib.getProfile(userProfiles, caller)) {
          case (?updated) #ok(updated);
          case null #err("Internal error");
        };
      };
    };
  };

  // -----------------------------------------------------------------------
  // Legacy save-profile endpoint (kept for backward compat)
  // -----------------------------------------------------------------------

  /// Creates or updates the caller's profile (name, bio, photo, role).
  /// Role is only honoured on first creation; updates cannot change role.
  public shared ({ caller }) func saveCallerUserProfile(input : UserTypes.UserProfileInput) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (userProfiles.get(caller)) {
      case null {
        AuthLib.saveProfile(userProfiles, caller, input);
      };
      case (?_existing) {
        AuthLib.updateProfile(_existing, input);
      };
    };
  };

  // -----------------------------------------------------------------------
  // Profile read (self or admin)
  // -----------------------------------------------------------------------

  /// Returns caller's own profile (same as getMyProfile but requires auth).
  public query ({ caller }) func getCallerUserProfile() : async ?UserTypes.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AuthLib.getProfile(userProfiles, caller);
  };

  /// Fetch any user's public profile (admin or self only).
  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserTypes.UserProfile {
    if (
      not Principal.equal(caller, user) and
      not AccessControl.isAdmin(accessControlState, caller)
    ) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    AuthLib.getProfile(userProfiles, user);
  };

  // -----------------------------------------------------------------------
  // Admin: user management
  // -----------------------------------------------------------------------

  /// Bootstrap: if no admin exists yet, the first call promotes the caller to admin.
  /// Subsequent calls are no-ops (cannot demote existing admin).
  public shared ({ caller }) func initAdmin() : async Bool {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers cannot become admin");
    };
    // Already an admin — no-op
    if (AccessControl.isAdmin(accessControlState, caller)) {
      return false;
    };
    // Only allow if no admin has been set yet
    let hasAdmin = userProfiles.values().any(
      func(p : UserTypes.UserProfileInternal) : Bool { p.role == #admin }
    );
    if (hasAdmin) {
      Runtime.trap("An admin already exists — cannot re-initialize");
    };
    // Ensure profile exists for caller
    switch (userProfiles.get(caller)) {
      case null {
        let input : UserTypes.SignUpInput = {
          name = "Admin";
          email = "";
          role = #admin;
          bio = null;
          phone = null;
          city = null;
        };
        ignore AuthLib.signUp(userProfiles, caller, input);
      };
      case (?p) { p.role := #admin };
    };
    true;
  };

  /// Admin: list all user profiles.
  public query ({ caller }) func listUserProfiles() : async [UserTypes.UserProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all profiles");
    };
    AuthLib.listProfiles(userProfiles);
  };

  /// Admin: get a specific user by principal.
  public query ({ caller }) func getUserById(userId : Principal) : async ?UserTypes.UserProfile {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view any user by ID");
    };
    AuthLib.getProfile(userProfiles, userId);
  };

  /// Admin: suspend a user account.
  public shared ({ caller }) func suspendUser(userId : Principal) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized");
    };
    if (AuthLib.suspendUser(userProfiles, userId)) #ok
    else #err("User not found");
  };

  /// Admin: activate (un-suspend) a user account.
  public shared ({ caller }) func activateUser(userId : Principal) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized");
    };
    if (AuthLib.activateUser(userProfiles, userId)) #ok
    else #err("User not found");
  };

  /// Admin: update a user's role.
  public shared ({ caller }) func setUserRole(user : Principal, role : UserTypes.UserRole) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized");
    };
    switch (userProfiles.get(user)) {
      case null { #err("User not found") };
      case (?p) { p.role := role; #ok };
    };
  };

  /// Admin: delete a user profile.
  public shared ({ caller }) func deleteUser(userId : Principal) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized");
    };
    if (AuthLib.deleteUser(userProfiles, userId)) #ok
    else #err("User not found");
  };

  /// Admin: get aggregate user statistics.
  public query ({ caller }) func getUserStats() : async UserTypes.UserStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view user stats");
    };
    AuthLib.getStats(userProfiles);
  };
};
