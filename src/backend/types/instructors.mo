import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type InstructorCategory = {
    #academic;
    #gym;
    #yoga;
    #sports;
  };

  public type VerificationStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type BadgeType = {
    #degree;
    #certification;
  };

  public type SessionMode = {
    #online;
    #offline;
  };

  /// Internal instructor profile (mutable fields)
  public type InstructorProfileInternal = {
    principal : Principal;
    var name : Text;
    var bio : Text;
    var photo : ?Storage.ExternalBlob;
    var category : InstructorCategory;
    var subjects : [Text]; // subjects or specializations
    var hourlyRate : Nat; // in cents
    var verificationStatus : VerificationStatus;
    var badgeType : ?BadgeType;
    var verificationNotes : Text;
    var ratingSum : Nat;
    var ratingCount : Nat;
    createdAt : Int;
  };

  /// Shared profile returned to frontend
  public type InstructorProfile = {
    principal : Principal;
    name : Text;
    bio : Text;
    photo : ?Storage.ExternalBlob;
    category : InstructorCategory;
    subjects : [Text];
    hourlyRate : Nat;
    verificationStatus : VerificationStatus;
    badgeType : ?BadgeType;
    verificationNotes : Text;
    ratingAverage : Float;
    ratingCount : Nat;
    createdAt : Int;
  };

  /// Input for creating/updating an instructor profile
  public type InstructorProfileInput = {
    name : Text;
    bio : Text;
    photo : ?Storage.ExternalBlob;
    category : InstructorCategory;
    subjects : [Text];
    hourlyRate : Nat;
    badgeType : ?BadgeType;
  };
};
