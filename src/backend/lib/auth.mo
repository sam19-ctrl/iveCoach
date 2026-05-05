import Map "mo:core/Map";
import Time "mo:core/Time";
import UserTypes "../types/users";

module {
  public type UserProfileInternal = UserTypes.UserProfileInternal;
  public type UserProfile = UserTypes.UserProfile;
  public type UserRole = UserTypes.UserRole;
  public type UserStatus = UserTypes.UserStatus;
  public type UserProfileInput = UserTypes.UserProfileInput;
  public type SignUpInput = UserTypes.SignUpInput;
  public type UpdateProfileInput = UserTypes.UpdateProfileInput;
  public type UserStats = UserTypes.UserStats;

  /// Convert internal mutable profile to shared API type.
  public func toPublic(p : UserProfileInternal) : UserProfile {
    {
      principal = p.principal;
      name = p.name;
      email = p.email;
      phone = p.phone;
      city = p.city;
      bio = p.bio;
      photo = p.photo;
      role = p.role;
      status = p.status;
      createdAt = p.createdAt;
    };
  };

  /// Create a new internal profile from SignUpInput.
  public func newProfileFromSignUp(
    id : Principal,
    input : SignUpInput,
  ) : UserProfileInternal {
    {
      principal = id;
      var name = input.name;
      var email = input.email;
      var phone = input.phone;
      var city = input.city;
      var bio = switch (input.bio) { case (?b) b; case null "" };
      var photo = null;
      var role = input.role;
      var status = #active;
      createdAt = Time.now();
    };
  };

  /// Create a new internal profile for a principal (legacy, from UserProfileInput).
  public func newProfile(
    id : Principal,
    input : UserProfileInput,
  ) : UserProfileInternal {
    {
      principal = id;
      var name = input.name;
      var email = "";
      var phone = null;
      var city = null;
      var bio = input.bio;
      var photo = input.photo;
      var role = input.role;
      var status = #active;
      createdAt = Time.now();
    };
  };

  /// Update mutable fields of an existing internal profile (legacy).
  public func updateProfile(
    profile : UserProfileInternal,
    input : UserProfileInput,
  ) {
    profile.name := input.name;
    profile.bio := input.bio;
    profile.photo := input.photo;
  };

  /// Partial update from UpdateProfileInput.
  public func applyUpdate(
    profile : UserProfileInternal,
    input : UpdateProfileInput,
  ) {
    switch (input.name) { case (?v) { profile.name := v }; case null {} };
    switch (input.email) { case (?v) { profile.email := v }; case null {} };
    switch (input.bio) { case (?v) { profile.bio := v }; case null {} };
    switch (input.phone) { case (?v) { profile.phone := ?v }; case null {} };
    switch (input.city) { case (?v) { profile.city := ?v }; case null {} };
    switch (input.photo) { case (?v) { profile.photo := ?v }; case null {} };
  };

  /// Get a shared profile by principal.
  public func getProfile(
    profiles : Map.Map<Principal, UserProfileInternal>,
    id : Principal,
  ) : ?UserProfile {
    switch (profiles.get(id)) {
      case (?p) { ?toPublic(p) };
      case null { null };
    };
  };

  /// Upsert a profile for the given principal (legacy path).
  public func saveProfile(
    profiles : Map.Map<Principal, UserProfileInternal>,
    id : Principal,
    input : UserProfileInput,
  ) {
    switch (profiles.get(id)) {
      case (?existing) { updateProfile(existing, input) };
      case null {
        profiles.add(id, newProfile(id, input));
      };
    };
  };

  /// Register a new user; returns false if already registered.
  public func signUp(
    profiles : Map.Map<Principal, UserProfileInternal>,
    id : Principal,
    input : SignUpInput,
  ) : Bool {
    switch (profiles.get(id)) {
      case (?_) { false }; // already registered
      case null {
        profiles.add(id, newProfileFromSignUp(id, input));
        true;
      };
    };
  };

  /// Suspend a user (admin action).
  public func suspendUser(
    profiles : Map.Map<Principal, UserProfileInternal>,
    id : Principal,
  ) : Bool {
    switch (profiles.get(id)) {
      case null { false };
      case (?p) { p.status := #suspended; true };
    };
  };

  /// Activate a user (admin action).
  public func activateUser(
    profiles : Map.Map<Principal, UserProfileInternal>,
    id : Principal,
  ) : Bool {
    switch (profiles.get(id)) {
      case null { false };
      case (?p) { p.status := #active; true };
    };
  };

  /// Delete a user profile (admin action).
  public func deleteUser(
    profiles : Map.Map<Principal, UserProfileInternal>,
    id : Principal,
  ) : Bool {
    switch (profiles.get(id)) {
      case null { false };
      case (?_) { profiles.remove(id); true };
    };
  };

  /// List all profiles as shared type.
  public func listProfiles(
    profiles : Map.Map<Principal, UserProfileInternal>,
  ) : [UserProfile] {
    profiles.values().map<UserProfileInternal, UserProfile>(func(p) { toPublic(p) }).toArray();
  };

  /// Compute aggregate stats across all users.
  public func getStats(
    profiles : Map.Map<Principal, UserProfileInternal>,
  ) : UserStats {
    var total = 0;
    var students = 0;
    var tutors = 0;
    var coaches = 0;
    var admins = 0;
    var active = 0;
    var suspended = 0;
    for ((_, p) in profiles.entries()) {
      total += 1;
      switch (p.role) {
        case (#student) { students += 1 };
        case (#tutor)   { tutors   += 1 };
        case (#coach)   { coaches  += 1 };
        case (#admin)   { admins   += 1 };
      };
      switch (p.status) {
        case (#active)    { active    += 1 };
        case (#suspended) { suspended += 1 };
      };
    };
    { total; students; tutors; coaches; admins; active; suspended };
  };
};
