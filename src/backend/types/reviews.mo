module {
  public type ReviewInternal = {
    id : Nat;
    bookingId : Nat;
    studentPrincipal : Principal;
    instructorPrincipal : Principal;
    rating : Nat; // 1-5
    var comment : Text;
    createdAt : Int;
  };

  public type Review = {
    id : Nat;
    bookingId : Nat;
    studentPrincipal : Principal;
    instructorPrincipal : Principal;
    rating : Nat;
    comment : Text;
    createdAt : Int;
  };

  public type ReviewInput = {
    bookingId : Nat;
    instructorPrincipal : Principal;
    rating : Nat;
    comment : Text;
  };
};
