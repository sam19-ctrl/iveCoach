import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface InstructorProfileInput {
    bio: string;
    subjects: Array<string>;
    badgeType?: BadgeType;
    name: string;
    hourlyRate: bigint;
    category: InstructorCategory;
    photo?: ExternalBlob;
}
export interface UserProfile {
    bio: string;
    status: UserStatus;
    principal: Principal;
    city?: string;
    name: string;
    createdAt: bigint;
    role: UserRole;
    email: string;
    phone?: string;
    photo?: ExternalBlob;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface VideoSessionRoom {
    status: RoomStatus;
    participantPrincipal: Principal;
    startedAt?: bigint;
    bookingId: string;
    endedAt?: bigint;
    hostPrincipal: Principal;
    roomCode: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Booking {
    id: bigint;
    paymentStatus: PaymentStatus;
    sessionDate: bigint;
    sessionMode: SessionMode;
    sessionNotes: string;
    createdAt: bigint;
    instructorPrincipal: Principal;
    studentPrincipal: Principal;
    slotId: bigint;
    bookingStatus: BookingStatus;
    commissionPercent: bigint;
    stripeSessionId?: string;
    priceInCents: bigint;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface Review {
    id: bigint;
    bookingId: bigint;
    createdAt: bigint;
    instructorPrincipal: Principal;
    studentPrincipal: Principal;
    comment: string;
    rating: bigint;
}
export interface BookingInput {
    sessionDate: bigint;
    sessionMode: SessionMode;
    instructorPrincipal: Principal;
    slotId: bigint;
    priceInCents: bigint;
}
export interface CredentialReviewInput {
    status: CredentialStatus;
    credentialId: bigint;
    notes: string;
}
export interface VideoSignal {
    fromPrincipal: Principal;
    timestamp: bigint;
    payload: string;
    signalType: string;
}
export interface InstructorProfile {
    bio: string;
    principal: Principal;
    ratingAverage: number;
    subjects: Array<string>;
    ratingCount: bigint;
    badgeType?: BadgeType;
    name: string;
    createdAt: bigint;
    hourlyRate: bigint;
    category: InstructorCategory;
    photo?: ExternalBlob;
    verificationNotes: string;
    verificationStatus: VerificationStatus;
}
export interface Credential {
    id: bigint;
    status: CredentialStatus;
    imageBlob: ExternalBlob;
    instructorPrincipal: Principal;
    submittedAt: bigint;
    reviewedAt?: bigint;
    adminNotes: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface UserApprovalInfo {
    status: ApprovalStatus;
    principal: Principal;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface AvailabilitySlot {
    id: bigint;
    endHour: bigint;
    dayOfWeek: bigint;
    instructorPrincipal: Principal;
    isActive: boolean;
    endMinute: bigint;
    startMinute: bigint;
    startHour: bigint;
}
export interface ReviewInput {
    bookingId: bigint;
    instructorPrincipal: Principal;
    comment: string;
    rating: bigint;
}
export interface UserProfileInput {
    bio: string;
    name: string;
    role: UserRole;
    photo?: ExternalBlob;
}
export interface UserStats {
    tutors: bigint;
    total: bigint;
    active: bigint;
    students: bigint;
    coaches: bigint;
    admins: bigint;
    suspended: bigint;
}
export enum BadgeType {
    degree = "degree",
    certification = "certification"
}
export enum BookingStatus {
    upcoming = "upcoming",
    cancelled = "cancelled",
    completed = "completed"
}
export enum CredentialStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum InstructorCategory {
    gym = "gym",
    yoga = "yoga",
    academic = "academic",
    sports = "sports"
}
export enum PaymentStatus {
    pending = "pending",
    paid = "paid",
    refunded = "refunded"
}
export enum RoomStatus {
    active = "active",
    ended = "ended",
    waiting = "waiting"
}
export enum SessionMode {
    offline = "offline",
    online = "online"
}
export enum UserRole {
    tutor = "tutor",
    admin = "admin",
    coach = "coach",
    student = "student"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum UserStatus {
    active = "active",
    suspended = "suspended"
}
export interface backendInterface {
    activateUser(userId: Principal): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addAvailabilitySlot(dayOfWeek: bigint, startHour: bigint, startMinute: bigint, endHour: bigint, endMinute: bigint): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    cancelBooking(bookingId: bigint): Promise<void>;
    completeBooking(bookingId: bigint, sessionNotes: string): Promise<void>;
    confirmBookingPayment(bookingId: bigint, stripeSessionId: string): Promise<void>;
    createBooking(input: BookingInput): Promise<bigint>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createVideoRoom(bookingId: bigint): Promise<string>;
    deactivateAvailabilitySlot(slotId: bigint): Promise<void>;
    deleteUser(userId: Principal): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    endSession(bookingId: bigint): Promise<void>;
    getAvailabilitySlots(instructorPrincipal: Principal): Promise<Array<AvailabilitySlot>>;
    getBooking(bookingId: bigint): Promise<Booking | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getCommissionPercent(): Promise<bigint>;
    getInstructorProfile(principal: Principal): Promise<InstructorProfile | null>;
    getInstructorReviews(instructorPrincipal: Principal): Promise<Array<Review>>;
    getMyBookingsAsInstructor(): Promise<Array<Booking>>;
    getMyBookingsAsStudent(): Promise<Array<Booking>>;
    getMyCredentials(): Promise<Array<Credential>>;
    getMyInstructorProfile(): Promise<InstructorProfile | null>;
    getMyProfile(): Promise<UserProfile | null>;
    getMyReviews(): Promise<Array<Review>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserById(userId: Principal): Promise<UserProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserStats(): Promise<UserStats>;
    getVideoRoom(bookingId: bigint): Promise<VideoSessionRoom | null>;
    getVideoRoomByCode(roomCode: string): Promise<VideoSessionRoom | null>;
    initAdmin(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isCallerApproved(): Promise<boolean>;
    isRegistered(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listAllBookings(): Promise<Array<Booking>>;
    listAllCredentials(): Promise<Array<Credential>>;
    listApprovals(): Promise<Array<UserApprovalInfo>>;
    listInstructors(): Promise<Array<InstructorProfile>>;
    listInstructorsByCategory(category: InstructorCategory): Promise<Array<InstructorProfile>>;
    listUserProfiles(): Promise<Array<UserProfile>>;
    pollSignals(bookingId: bigint, afterTimestamp: bigint): Promise<Array<VideoSignal>>;
    requestApproval(): Promise<void>;
    reviewCredential(input: CredentialReviewInput): Promise<void>;
    reviewInstructorVerification(instructorPrincipal: Principal, status: VerificationStatus, notes: string): Promise<void>;
    saveCallerUserProfile(input: UserProfileInput): Promise<void>;
    saveInstructorProfile(input: InstructorProfileInput): Promise<void>;
    sendSignal(bookingId: bigint, signalType: string, payload: string): Promise<void>;
    setApproval(user: Principal, status: ApprovalStatus): Promise<void>;
    setCommissionPercent(percent: bigint): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    setUserRole(user: Principal, role: UserRole): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    signUp(name: string, email: string, role: UserRole, bio: string | null, phone: string | null, city: string | null): Promise<{
        __kind__: "ok";
        ok: UserProfile;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitReview(input: ReviewInput): Promise<bigint>;
    suspendUser(userId: Principal): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateAvailabilitySlot(slotId: bigint, dayOfWeek: bigint, startHour: bigint, startMinute: bigint, endHour: bigint, endMinute: bigint): Promise<void>;
    updateMyProfile(name: string | null, email: string | null, bio: string | null, phone: string | null, city: string | null): Promise<{
        __kind__: "ok";
        ok: UserProfile;
    } | {
        __kind__: "err";
        err: string;
    }>;
    uploadCredential(imageBlob: ExternalBlob): Promise<bigint>;
}
