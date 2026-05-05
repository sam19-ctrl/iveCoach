import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ReviewLib "../lib/reviews";
import ReviewTypes "../types/reviews";
import InstructorTypes "../types/instructors";
import Time "mo:core/Time";

mixin (
  accessControlState : AccessControl.AccessControlState,
  reviews : List.List<ReviewTypes.ReviewInternal>,
  instructorProfiles : Map.Map<Principal, InstructorTypes.InstructorProfileInternal>,
) {
  /// Student submits a review for a completed booking
  public shared ({ caller }) func submitReview(input : ReviewTypes.ReviewInput) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to submit a review");
    };
    let id = ReviewLib.submitReview(reviews, reviews.size(), caller, input, input.instructorPrincipal, Time.now());
    id;
  };

  /// Get all reviews for an instructor (public)
  public query func getInstructorReviews(instructorPrincipal : Principal) : async [ReviewTypes.Review] {
    ReviewLib.getReviewsByInstructor(reviews, instructorPrincipal);
  };

  /// Get all reviews left by the calling student
  public query ({ caller }) func getMyReviews() : async [ReviewTypes.Review] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ReviewLib.getReviewsByStudent(reviews, caller);
  };
};
