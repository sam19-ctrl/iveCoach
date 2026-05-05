import List "mo:core/List";
import Types "../types/reviews";

module {
  public func submitReview(
    reviews : List.List<Types.ReviewInternal>,
    nextId : Nat,
    studentPrincipal : Principal,
    input : Types.ReviewInput,
    instructorPrincipal : Principal,
    now : Int,
  ) : Nat {
    let review : Types.ReviewInternal = {
      id = nextId;
      bookingId = input.bookingId;
      studentPrincipal;
      instructorPrincipal;
      rating = input.rating;
      var comment = input.comment;
      createdAt = now;
    };
    reviews.add(review);
    nextId;
  };

  public func getReviewsByInstructor(
    reviews : List.List<Types.ReviewInternal>,
    instructorPrincipal : Principal,
  ) : [Types.Review] {
    reviews
      .filter(func(r) { r.instructorPrincipal == instructorPrincipal })
      .map<Types.ReviewInternal, Types.Review>(func(r) { toPublic(r) })
      .toArray();
  };

  public func getReviewsByStudent(
    reviews : List.List<Types.ReviewInternal>,
    studentPrincipal : Principal,
  ) : [Types.Review] {
    reviews
      .filter(func(r) { r.studentPrincipal == studentPrincipal })
      .map<Types.ReviewInternal, Types.Review>(func(r) { toPublic(r) })
      .toArray();
  };

  public func hasReviewedBooking(
    reviews : List.List<Types.ReviewInternal>,
    bookingId : Nat,
    studentPrincipal : Principal,
  ) : Bool {
    switch (reviews.find(func(r) { r.bookingId == bookingId and r.studentPrincipal == studentPrincipal })) {
      case (?_) true;
      case null false;
    };
  };

  public func toPublic(internal : Types.ReviewInternal) : Types.Review {
    {
      id = internal.id;
      bookingId = internal.bookingId;
      studentPrincipal = internal.studentPrincipal;
      instructorPrincipal = internal.instructorPrincipal;
      rating = internal.rating;
      comment = internal.comment;
      createdAt = internal.createdAt;
    };
  };
};
