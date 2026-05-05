import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type CredentialStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type CredentialInternal = {
    id : Nat;
    instructorPrincipal : Principal;
    var imageBlob : Storage.ExternalBlob;
    var status : CredentialStatus;
    var adminNotes : Text;
    submittedAt : Int;
    var reviewedAt : ?Int;
  };

  public type Credential = {
    id : Nat;
    instructorPrincipal : Principal;
    imageBlob : Storage.ExternalBlob;
    status : CredentialStatus;
    adminNotes : Text;
    submittedAt : Int;
    reviewedAt : ?Int;
  };

  public type CredentialReviewInput = {
    credentialId : Nat;
    status : CredentialStatus;
    notes : Text;
  };
};
