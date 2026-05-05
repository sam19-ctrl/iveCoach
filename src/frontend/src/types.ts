// Core domain types for LiveCoach marketplace

export type UserRole = "student" | "instructor" | "admin";

export type SessionMode = "online" | "offline";

export type VerificationStatus = "pending" | "verified" | "rejected";

export type InstructorCategory =
  | "academic"
  | "sports"
  | "dance"
  | "yoga_wellness"
  | "music"
  | "fitness_gym";

export const CATEGORY_LABELS: Record<InstructorCategory, string> = {
  academic: "Academic",
  sports: "Sports",
  dance: "Dance",
  yoga_wellness: "Yoga & Wellness",
  music: "Music",
  fitness_gym: "Fitness & Gym",
};

export const CATEGORY_ICONS: Record<InstructorCategory, string> = {
  academic: "📚",
  sports: "🏅",
  dance: "💃",
  yoga_wellness: "🧘",
  music: "🎵",
  fitness_gym: "🏋️",
};

export const ALL_CATEGORIES: InstructorCategory[] = [
  "academic",
  "sports",
  "dance",
  "yoga_wellness",
  "music",
  "fitness_gym",
];

export interface InstructorProfile {
  id: string;
  name: string;
  bio: string;
  category: InstructorCategory;
  specializations: string[];
  photoUrl: string;
  hourlyRate: number;
  currency: string;
  rating: number;
  reviewCount: number;
  verificationStatus: VerificationStatus;
  verificationDoc: string;
  certifications: string[];
  location: string;
  supportsOnline: boolean;
  supportsOffline: boolean;
  tags: string[];
  totalStudents: number;
  yearsExperience: number;
  featured: boolean;
  isActive: boolean;
}

export interface AvailabilitySlot {
  id: string;
  instructorId: string;
  startTime: number;
  endTime: number;
  sessionMode: SessionMode;
  isBooked: boolean;
}

export interface Booking {
  id: string;
  studentId: string;
  instructorId: string;
  slotId: string;
  sessionMode: SessionMode;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: number;
  notes: string;
  instructorName: string;
  instructorPhoto: string;
  category: InstructorCategory;
  startTime: number;
  endTime: number;
  totalAmount: number;
}

export interface Review {
  id: string;
  instructorId: string;
  studentId: string;
  studentName: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface ApprovalRequest {
  userId: string;
  requestedRole: UserRole;
  submittedAt: number;
  status: "pending" | "approved" | "rejected";
}
