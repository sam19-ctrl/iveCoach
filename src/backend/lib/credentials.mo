import List "mo:core/List";
import Storage "mo:caffeineai-object-storage/Storage";
import Types "../types/credentials";

module {
  public func submitCredential(
    credentials : List.List<Types.CredentialInternal>,
    nextId : Nat,
    instructorPrincipal : Principal,
    imageBlob : Storage.ExternalBlob,
    now : Int,
  ) : Nat {
    let id = nextId;
    let credential : Types.CredentialInternal = {
      id;
      instructorPrincipal;
      var imageBlob = imageBlob;
      var status = #pending;
      var adminNotes = "";
      submittedAt = now;
      var reviewedAt = null;
    };
    credentials.add(credential);
    id;
  };

  public func reviewCredential(
    credentials : List.List<Types.CredentialInternal>,
    input : Types.CredentialReviewInput,
    now : Int,
  ) : () {
    switch (credentials.find(func(c : Types.CredentialInternal) : Bool { c.id == input.credentialId })) {
      case null { };
      case (?c) {
        c.status := input.status;
        c.adminNotes := input.notes;
        c.reviewedAt := ?now;
      };
    };
  };

  public func getCredentialsByInstructor(
    credentials : List.List<Types.CredentialInternal>,
    instructorPrincipal : Principal,
  ) : [Types.Credential] {
    credentials
      .filter(func(c : Types.CredentialInternal) : Bool { c.instructorPrincipal == instructorPrincipal })
      .map<Types.CredentialInternal, Types.Credential>(func(c) { toPublic(c) })
      .toArray();
  };

  public func listAllCredentials(
    credentials : List.List<Types.CredentialInternal>,
  ) : [Types.Credential] {
    credentials
      .map<Types.CredentialInternal, Types.Credential>(func(c) { toPublic(c) })
      .toArray();
  };

  public func toPublic(internal : Types.CredentialInternal) : Types.Credential {
    {
      id = internal.id;
      instructorPrincipal = internal.instructorPrincipal;
      imageBlob = internal.imageBlob;
      status = internal.status;
      adminNotes = internal.adminNotes;
      submittedAt = internal.submittedAt;
      reviewedAt = internal.reviewedAt;
    };
  };
};
