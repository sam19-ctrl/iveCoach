import Map "mo:core/Map";
import Float "mo:core/Float";
import Types "../types/instructors";

module {
  public func getProfile(
    profiles : Map.Map<Principal, Types.InstructorProfileInternal>,
    principal : Principal,
  ) : ?Types.InstructorProfile {
    switch (profiles.get(principal)) {
      case null null;
      case (?p) ?toPublic(p);
    };
  };

  public func listProfiles(
    profiles : Map.Map<Principal, Types.InstructorProfileInternal>,
  ) : [Types.InstructorProfile] {
    let iter = profiles.values();
    let mapped = iter.map(func(p : Types.InstructorProfileInternal) : Types.InstructorProfile { toPublic(p) });
    mapped.toArray();
  };

  public func listByCategory(
    profiles : Map.Map<Principal, Types.InstructorProfileInternal>,
    category : Types.InstructorCategory,
  ) : [Types.InstructorProfile] {
    let iter = profiles.values();
    let filtered = iter.filter(func(p : Types.InstructorProfileInternal) : Bool { p.category == category });
    let mapped = filtered.map(func(p : Types.InstructorProfileInternal) : Types.InstructorProfile { toPublic(p) });
    mapped.toArray();
  };

  public func upsertProfile(
    profiles : Map.Map<Principal, Types.InstructorProfileInternal>,
    principal : Principal,
    input : Types.InstructorProfileInput,
    now : Int,
  ) : () {
    switch (profiles.get(principal)) {
      case (?existing) {
        existing.name := input.name;
        existing.bio := input.bio;
        existing.photo := input.photo;
        existing.category := input.category;
        existing.subjects := input.subjects;
        existing.hourlyRate := input.hourlyRate;
        existing.badgeType := input.badgeType;
      };
      case null {
        let profile : Types.InstructorProfileInternal = {
          principal;
          var name = input.name;
          var bio = input.bio;
          var photo = input.photo;
          var category = input.category;
          var subjects = input.subjects;
          var hourlyRate = input.hourlyRate;
          var verificationStatus = #pending;
          var badgeType = input.badgeType;
          var verificationNotes = "";
          var ratingSum = 0;
          var ratingCount = 0;
          createdAt = now;
        };
        profiles.add(principal, profile);
      };
    };
  };

  public func setVerification(
    profiles : Map.Map<Principal, Types.InstructorProfileInternal>,
    principal : Principal,
    status : Types.VerificationStatus,
    notes : Text,
  ) : () {
    switch (profiles.get(principal)) {
      case null { }; // silently ignore if not found
      case (?p) {
        p.verificationStatus := status;
        p.verificationNotes := notes;
      };
    };
  };

  public func updateRating(
    profiles : Map.Map<Principal, Types.InstructorProfileInternal>,
    principal : Principal,
    rating : Nat,
  ) : () {
    switch (profiles.get(principal)) {
      case null { };
      case (?p) {
        p.ratingSum := p.ratingSum + rating;
        p.ratingCount := p.ratingCount + 1;
      };
    };
  };

  public func toPublic(internal : Types.InstructorProfileInternal) : Types.InstructorProfile {
    let avg : Float = if (internal.ratingCount == 0) {
      0.0;
    } else {
      internal.ratingSum.toFloat() / internal.ratingCount.toFloat();
    };
    {
      principal = internal.principal;
      name = internal.name;
      bio = internal.bio;
      photo = internal.photo;
      category = internal.category;
      subjects = internal.subjects;
      hourlyRate = internal.hourlyRate;
      verificationStatus = internal.verificationStatus;
      badgeType = internal.badgeType;
      verificationNotes = internal.verificationNotes;
      ratingAverage = avg;
      ratingCount = internal.ratingCount;
      createdAt = internal.createdAt;
    };
  };
};
