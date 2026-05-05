import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserRole = {
    #student;
    #tutor;
    #coach;
    #admin;
  };

  public type UserStatus = {
    #active;
    #suspended;
  };

  /// Shared (API-boundary) profile returned to frontend
  public type UserProfile = {
    principal : Principal;
    name : Text;
    email : Text;
    phone : ?Text;
    city : ?Text;
    bio : Text;
    photo : ?Storage.ExternalBlob;
    role : UserRole;
    status : UserStatus;
    createdAt : Int;
  };

  /// Internal profile with mutable fields
  public type UserProfileInternal = {
    principal : Principal;
    var name : Text;
    var email : Text;
    var phone : ?Text;
    var city : ?Text;
    var bio : Text;
    var photo : ?Storage.ExternalBlob;
    var role : UserRole;
    var status : UserStatus;
    createdAt : Int;
  };

  /// Input for creating a user profile (sign-up)
  public type SignUpInput = {
    name : Text;
    email : Text;
    role : UserRole;
    bio : ?Text;
    phone : ?Text;
    city : ?Text;
  };

  /// Input for updating a user profile
  public type UpdateProfileInput = {
    name : ?Text;
    email : ?Text;
    bio : ?Text;
    phone : ?Text;
    city : ?Text;
    photo : ?Storage.ExternalBlob;
  };

  /// Legacy input (kept for backward compatibility with existing save endpoint)
  public type UserProfileInput = {
    name : Text;
    bio : Text;
    photo : ?Storage.ExternalBlob;
    role : UserRole;
  };

  /// Admin user stats summary
  public type UserStats = {
    total : Nat;
    students : Nat;
    tutors : Nat;
    coaches : Nat;
    admins : Nat;
    active : Nat;
    suspended : Nat;
  };
};
