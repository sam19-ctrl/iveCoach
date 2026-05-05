import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Storage "mo:caffeineai-object-storage/Storage";
import CredentialLib "../lib/credentials";
import CredentialTypes "../types/credentials";

mixin (
  accessControlState : AccessControl.AccessControlState,
  credentials : List.List<CredentialTypes.CredentialInternal>,
) {
  /// Instructor uploads a credential image for review
  public shared ({ caller }) func uploadCredential(imageBlob : Storage.ExternalBlob) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to upload credentials");
    };
    let id = credentials.size();
    ignore CredentialLib.submitCredential(credentials, id, caller, imageBlob, Time.now());
    id;
  };

  /// Get caller's own credentials
  public query ({ caller }) func getMyCredentials() : async [CredentialTypes.Credential] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    CredentialLib.getCredentialsByInstructor(credentials, caller);
  };

  /// Admin: list all credentials
  public query ({ caller }) func listAllCredentials() : async [CredentialTypes.Credential] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all credentials");
    };
    CredentialLib.listAllCredentials(credentials);
  };

  /// Admin: approve or reject a credential
  public shared ({ caller }) func reviewCredential(input : CredentialTypes.CredentialReviewInput) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can review credentials");
    };
    CredentialLib.reviewCredential(credentials, input, Time.now());
  };
};
