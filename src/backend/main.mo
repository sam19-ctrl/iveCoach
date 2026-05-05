
import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import UserApproval "mo:caffeineai-user-approval/approval";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Runtime "mo:core/Runtime";
import InstructorTypes "types/instructors";
import CredentialTypes "types/credentials";
import BookingTypes "types/bookings";
import ReviewTypes "types/reviews";
import MixinInstructors "mixins/instructors-api";
import MixinCredentials "mixins/credentials-api";
import MixinAvailability "mixins/availability-api";
import MixinBookings "mixins/bookings-api";
import MixinReviews "mixins/reviews-api";
import UserTypes "types/users";
import MixinAuth "mixins/auth-api";
import VideoTypes "types/video";
import MixinVideo "mixins/video-api";


actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- User approval (instructor activation gate) ---
  let approvalState = UserApproval.initState(accessControlState);

  public query ({ caller }) func isCallerApproved() : async Bool {
    AccessControl.hasPermission(accessControlState, caller, #admin) or UserApproval.isApproved(approvalState, caller);
  };

  public shared ({ caller }) func requestApproval() : async () {
    UserApproval.requestApproval(approvalState, caller);
  };

  public shared ({ caller }) func setApproval(user : Principal, status : UserApproval.ApprovalStatus) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    UserApproval.setApproval(approvalState, user, status);
  };

  public query ({ caller }) func listApprovals() : async [UserApproval.UserApprovalInfo] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    UserApproval.listApprovals(approvalState);
  };

  // --- Object Storage ---
  include MixinObjectStorage();

  // --- User profiles (auth domain) ---
  let userProfiles = Map.empty<Principal, UserTypes.UserProfileInternal>();
  include MixinAuth(accessControlState, userProfiles);

  // --- Instructor profiles ---
  let instructorProfiles = Map.empty<Principal, InstructorTypes.InstructorProfileInternal>();
  include MixinInstructors(accessControlState, instructorProfiles);

  // --- Credential uploads ---
  let credentials = List.empty<CredentialTypes.CredentialInternal>();
  include MixinCredentials(accessControlState, credentials);

  // --- Availability slots ---
  let availabilitySlots = List.empty<BookingTypes.AvailabilitySlotInternal>();
  include MixinAvailability(accessControlState, availabilitySlots);

  // --- Bookings ---
  let bookings = List.empty<BookingTypes.BookingInternal>();
  let commission = { var percent : Nat = 10 };
  include MixinBookings(accessControlState, bookings, commission);

  // --- Reviews ---
  let reviews = List.empty<ReviewTypes.ReviewInternal>();
  include MixinReviews(accessControlState, reviews, instructorProfiles);

  // --- Video sessions ---
  let videoRooms = List.empty<VideoTypes.VideoSessionRoomInternal>();
  include MixinVideo(accessControlState, bookings, videoRooms);

  // --- Stripe ---
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfiguration := ?config;
  };

  func getStripeConfig() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case null { Runtime.trap("Stripe is not configured") };
      case (?cfg) { cfg };
    };
  };

  public shared ({ caller }) func createCheckoutSession(
    items : [Stripe.ShoppingItem],
    successUrl : Text,
    cancelUrl : Text,
  ) : async Text {
    await Stripe.createCheckoutSession(getStripeConfig(), caller, items, successUrl, cancelUrl, transform);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfig(), sessionId, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
