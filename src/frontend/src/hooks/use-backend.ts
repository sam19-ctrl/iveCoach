import { createActor } from "@/backend";
import type {
  AvailabilitySlot,
  Booking,
  InstructorCategory,
  InstructorProfile,
  Review,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const SAMPLE_INSTRUCTORS: InstructorProfile[] = [
  // ── Academic ─────────────────────────────────────────────────────────────────
  {
    id: "1",
    name: "Rajesh Kumar",
    bio: "PhD Mathematics from IIT Delhi, 12 years teaching JEE/NEET aspirants with a 94% success rate.",
    category: "academic",
    specializations: ["Mathematics", "Physics", "JEE Advanced"],
    photoUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 1200,
    currency: "₹",
    rating: 4.9,
    reviewCount: 234,
    verificationStatus: "verified",
    verificationDoc: "PhD Mathematics, IIT Delhi",
    certifications: ["PhD Mathematics (IIT Delhi)", "JEE Advanced Mentor"],
    location: "Delhi",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["IIT Alumni", "JEE", "CBSE Expert", "Problem Solving"],
    totalStudents: 320,
    yearsExperience: 12,
    featured: true,
    isActive: true,
  },
  {
    id: "2",
    name: "Priya Sharma",
    bio: "MA English Literature from JNU. Specialises in creative writing, IELTS, and spoken English for working professionals.",
    category: "academic",
    specializations: ["English Literature", "IELTS", "Spoken English"],
    photoUrl:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 800,
    currency: "₹",
    rating: 4.8,
    reviewCount: 189,
    verificationStatus: "verified",
    verificationDoc: "MA English Literature, JNU",
    certifications: ["MA English Literature (JNU)", "IELTS Trainer"],
    location: "Hyderabad",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["IELTS", "Creative Writing", "Grammar", "Public Speaking"],
    totalStudents: 275,
    yearsExperience: 9,
    featured: true,
    isActive: true,
  },
  {
    id: "3",
    name: "Aarav Mehta",
    bio: "Full-stack developer and ex-Google SWE. Teaches Python, DSA, and system design to students from beginner to FAANG-level.",
    category: "academic",
    specializations: ["Python", "Data Structures", "System Design"],
    photoUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 2000,
    currency: "₹",
    rating: 4.9,
    reviewCount: 156,
    verificationStatus: "verified",
    verificationDoc: "B.Tech CS, BITS Pilani",
    certifications: ["B.Tech CS (BITS Pilani)", "Google SWE Alumni"],
    location: "Bangalore",
    supportsOnline: true,
    supportsOffline: false,
    tags: ["Python", "React", "DSA", "FAANG Prep"],
    totalStudents: 198,
    yearsExperience: 7,
    featured: false,
    isActive: true,
  },
  // ── Sports ───────────────────────────────────────────────────────────────────
  {
    id: "4",
    name: "Virat Singh",
    bio: "BCCI Level 2 certified cricket coach, ex-India U19 squad. Has trained 50+ cricketers to district and state level.",
    category: "sports",
    specializations: ["Batting", "Bowling", "Fielding Drills"],
    photoUrl:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 1000,
    currency: "₹",
    rating: 4.9,
    reviewCount: 87,
    verificationStatus: "verified",
    verificationDoc: "BCCI Level 2 Coaching Certificate",
    certifications: ["BCCI Level 2 Coach", "NCA Certified"],
    location: "Delhi",
    supportsOnline: false,
    supportsOffline: true,
    tags: ["Cricket", "Batting", "Bowling", "Youth Coaching"],
    totalStudents: 95,
    yearsExperience: 8,
    featured: true,
    isActive: true,
  },
  {
    id: "5",
    name: "Arjun Singh",
    bio: "AFC B-license holder and ISL academy coach with 10 years of grassroots football development experience across Delhi and Mumbai.",
    category: "sports",
    specializations: ["Football", "Dribbling", "Tactical Training"],
    photoUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 900,
    currency: "₹",
    rating: 4.7,
    reviewCount: 63,
    verificationStatus: "verified",
    verificationDoc: "AFC B License",
    certifications: ["AFC B License", "AIFF Youth Coach"],
    location: "Mumbai",
    supportsOnline: false,
    supportsOffline: true,
    tags: ["Football", "Tactical", "Youth Development", "Fitness"],
    totalStudents: 78,
    yearsExperience: 10,
    featured: false,
    isActive: true,
  },
  {
    id: "6",
    name: "Neha Patel",
    bio: "National-level swimmer and FINA-certified coach specialising in competitive swimming and open-water techniques.",
    category: "sports",
    specializations: ["Swimming", "Butterfly Stroke", "Open Water"],
    photoUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 1100,
    currency: "₹",
    rating: 4.8,
    reviewCount: 54,
    verificationStatus: "verified",
    verificationDoc: "FINA Swimming Coach Level 2",
    certifications: ["FINA Level 2 Coach", "SAI Certified"],
    location: "Pune",
    supportsOnline: false,
    supportsOffline: true,
    tags: ["Swimming", "Competitive", "Technique", "Endurance"],
    totalStudents: 62,
    yearsExperience: 9,
    featured: false,
    isActive: true,
  },
  // ── Dance ────────────────────────────────────────────────────────────────────
  {
    id: "7",
    name: "Pooja Krishnan",
    bio: "Trained under Saroj Khan school, choreographer for 3 Bollywood projects. Teaches Bollywood dance to all age groups.",
    category: "dance",
    specializations: ["Bollywood", "Freestyle", "Choreography"],
    photoUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 700,
    currency: "₹",
    rating: 4.9,
    reviewCount: 142,
    verificationStatus: "verified",
    verificationDoc: "Diploma in Dance, Mumbai",
    certifications: [
      "Diploma in Dance Performance (Mumbai)",
      "Bollywood Academy Certified",
    ],
    location: "Mumbai",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Bollywood", "Choreography", "Stage Performance", "Kids Dance"],
    totalStudents: 210,
    yearsExperience: 11,
    featured: true,
    isActive: true,
  },
  {
    id: "8",
    name: "Arjun Nair",
    bio: "International Hip-Hop artist, featured in Red Bull BC One. Teaches breaking, locking, and popping for competitions.",
    category: "dance",
    specializations: ["Hip-Hop", "Breaking", "Battle Dance"],
    photoUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 900,
    currency: "₹",
    rating: 4.8,
    reviewCount: 98,
    verificationStatus: "verified",
    verificationDoc: "Red Bull BC One Participant",
    certifications: ["Red Bull BC One Participant", "ABDC India Finalist"],
    location: "Chennai",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Hip-Hop", "Breaking", "Popping", "Battle Dance"],
    totalStudents: 134,
    yearsExperience: 8,
    featured: false,
    isActive: true,
  },
  {
    id: "9",
    name: "Meera Rao",
    bio: "Bharatanatyam Arangetram graduate from Kalakshetra, Chennai. 15 years of classical dance teaching for stage performances.",
    category: "dance",
    specializations: ["Bharatanatyam", "Classical", "Abhinaya"],
    photoUrl:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 600,
    currency: "₹",
    rating: 5.0,
    reviewCount: 76,
    verificationStatus: "verified",
    verificationDoc: "Kalakshetra Arangetram Certificate",
    certifications: ["Kalakshetra Arangetram", "Sangeet Natak Akademi Award"],
    location: "Chennai",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Bharatanatyam", "Classical", "Mudras", "Stage"],
    totalStudents: 88,
    yearsExperience: 15,
    featured: true,
    isActive: true,
  },
  // ── Yoga & Wellness ──────────────────────────────────────────────────────────
  {
    id: "10",
    name: "Sunita Devi",
    bio: "RYT-500 certified Hatha Yoga teacher with 14 years of experience. Expert in therapeutic yoga for back pain and stress.",
    category: "yoga_wellness",
    specializations: ["Hatha Yoga", "Therapeutic Yoga", "Pranayama"],
    photoUrl:
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 600,
    currency: "₹",
    rating: 4.9,
    reviewCount: 287,
    verificationStatus: "verified",
    verificationDoc: "RYT-500 Yoga Alliance",
    certifications: ["RYT-500 (Yoga Alliance)", "Therapeutic Yoga Specialist"],
    location: "Rishikesh",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Hatha Yoga", "Therapeutic", "Pranayama", "Flexibility"],
    totalStudents: 480,
    yearsExperience: 14,
    featured: true,
    isActive: true,
  },
  {
    id: "11",
    name: "Om Prakash Gupta",
    bio: "Vipassana meditation teacher trained in Bodh Gaya. Specialist in mindfulness-based stress reduction (MBSR) techniques.",
    category: "yoga_wellness",
    specializations: ["Meditation", "Mindfulness", "MBSR"],
    photoUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 500,
    currency: "₹",
    rating: 4.8,
    reviewCount: 164,
    verificationStatus: "verified",
    verificationDoc: "Vipassana Teacher Certification",
    certifications: ["Vipassana Teacher (Bodh Gaya)", "MBSR Certified"],
    location: "Varanasi",
    supportsOnline: true,
    supportsOffline: false,
    tags: ["Meditation", "Mindfulness", "Stress Relief", "MBSR"],
    totalStudents: 320,
    yearsExperience: 18,
    featured: false,
    isActive: true,
  },
  {
    id: "12",
    name: "Kavita Bose",
    bio: "Zumba instructor and ACE-certified fitness coach. Blends Latin dance rhythms with cardio for fun high-energy classes.",
    category: "yoga_wellness",
    specializations: ["Zumba", "Cardio Dance", "HIIT Wellness"],
    photoUrl:
      "https://images.unsplash.com/photo-1525130413817-d45c1d127c42?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 700,
    currency: "₹",
    rating: 4.7,
    reviewCount: 213,
    verificationStatus: "verified",
    verificationDoc: "Zumba International License",
    certifications: ["Zumba International License", "ACE Certified Trainer"],
    location: "Kolkata",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Zumba", "Cardio", "Dance Fitness", "Group Classes"],
    totalStudents: 356,
    yearsExperience: 7,
    featured: false,
    isActive: true,
  },
  // ── Music ────────────────────────────────────────────────────────────────────
  {
    id: "13",
    name: "Rohan Malhotra",
    bio: "Trinity College London Grade 8 guitarist. Teaches acoustic, electric, and fingerstyle to beginners and advanced students.",
    category: "music",
    specializations: ["Guitar", "Fingerstyle", "Music Theory"],
    photoUrl:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 800,
    currency: "₹",
    rating: 4.8,
    reviewCount: 127,
    verificationStatus: "verified",
    verificationDoc: "Trinity College London Grade 8",
    certifications: [
      "Trinity College Grade 8 Guitar",
      "RSL Rock School Certified",
    ],
    location: "Bangalore",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Guitar", "Acoustic", "Electric", "Music Theory"],
    totalStudents: 165,
    yearsExperience: 10,
    featured: false,
    isActive: true,
  },
  {
    id: "14",
    name: "Ananya Iyer",
    bio: "Hindustani classical vocalist trained under Pt. Rajan Sajan Misra school. Also teaches semi-classical and Bollywood.",
    category: "music",
    specializations: ["Hindustani Vocals", "Semi-Classical", "Bhajans"],
    photoUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 900,
    currency: "₹",
    rating: 4.9,
    reviewCount: 93,
    verificationStatus: "verified",
    verificationDoc: "Prayag Sangeet Samiti Visharad",
    certifications: [
      "Prayag Sangeet Samiti Visharad",
      "All India Radio Empanelled",
    ],
    location: "Varanasi",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Hindustani", "Ragas", "Semi-Classical", "Thumri"],
    totalStudents: 108,
    yearsExperience: 13,
    featured: true,
    isActive: true,
  },
  {
    id: "15",
    name: "Siddharth Joshi",
    bio: "Carnatic violin maestro and Trinity-certified piano teacher. Specialises in fusion and Western classical piano.",
    category: "music",
    specializations: ["Piano", "Carnatic Violin", "Western Classical"],
    photoUrl:
      "https://images.unsplash.com/photo-1541216970279-affbfdd55aa8?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 1000,
    currency: "₹",
    rating: 4.7,
    reviewCount: 71,
    verificationStatus: "verified",
    verificationDoc: "Trinity Guildhall Piano Grade 8",
    certifications: [
      "Trinity Guildhall Piano Grade 8",
      "Carnatic Music Vidwan",
    ],
    location: "Chennai",
    supportsOnline: true,
    supportsOffline: false,
    tags: ["Piano", "Violin", "Carnatic", "Fusion"],
    totalStudents: 89,
    yearsExperience: 11,
    featured: false,
    isActive: true,
  },
  // ── Fitness & Gym ────────────────────────────────────────────────────────────
  {
    id: "16",
    name: "Karan Khanna",
    bio: "NSCA-CSCS certified personal trainer, former NPC Physique competitor. Specialises in body transformation and strength.",
    category: "fitness_gym",
    specializations: [
      "Personal Training",
      "Strength & Conditioning",
      "Body Transformation",
    ],
    photoUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 1500,
    currency: "₹",
    rating: 4.9,
    reviewCount: 168,
    verificationStatus: "verified",
    verificationDoc: "NSCA-CSCS Certification",
    certifications: [
      "NSCA-CSCS",
      "NASM Personal Trainer",
      "NPC Physique Competitor",
    ],
    location: "Mumbai",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["Strength", "Hypertrophy", "Fat Loss", "Nutrition"],
    totalStudents: 215,
    yearsExperience: 9,
    featured: true,
    isActive: true,
  },
  {
    id: "17",
    name: "Deepika Nanda",
    bio: "CrossFit Level 2 trainer and functional fitness specialist. High-energy group and 1-on-1 sessions for all fitness levels.",
    category: "fitness_gym",
    specializations: ["CrossFit", "Functional Fitness", "HIIT"],
    photoUrl:
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 1200,
    currency: "₹",
    rating: 4.7,
    reviewCount: 134,
    verificationStatus: "verified",
    verificationDoc: "CrossFit Level 2 Trainer",
    certifications: ["CrossFit L2 Trainer", "Precision Nutrition Certified"],
    location: "Delhi",
    supportsOnline: true,
    supportsOffline: true,
    tags: ["CrossFit", "HIIT", "Functional", "Group Training"],
    totalStudents: 178,
    yearsExperience: 7,
    featured: false,
    isActive: true,
  },
  {
    id: "18",
    name: "Nikhil Thakur",
    bio: "Sports Nutritionist with MSc from SNDT University. Helps athletes and fitness enthusiasts optimise performance through diet.",
    category: "fitness_gym",
    specializations: [
      "Sports Nutrition",
      "Diet Planning",
      "Performance Optimisation",
    ],
    photoUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
    hourlyRate: 1800,
    currency: "₹",
    rating: 4.8,
    reviewCount: 89,
    verificationStatus: "verified",
    verificationDoc: "MSc Sports Nutrition",
    certifications: [
      "MSc Sports Nutrition (SNDT)",
      "ISSN Certified Nutritionist",
    ],
    location: "Bangalore",
    supportsOnline: true,
    supportsOffline: false,
    tags: ["Nutrition", "Diet Plans", "Sports Science", "Supplements"],
    totalStudents: 143,
    yearsExperience: 8,
    featured: false,
    isActive: true,
  },
];

const NOW = Date.now();
const H = 3_600_000;
const D = 86_400_000;

function slot(
  id: string,
  instructorId: string,
  daysFromNow: number,
  hour: number,
  mode: "online" | "offline",
): AvailabilitySlot {
  const start = NOW + daysFromNow * D + hour * H;
  return {
    id,
    instructorId,
    startTime: start,
    endTime: start + H,
    sessionMode: mode,
    isBooked: false,
  };
}

export const SAMPLE_SLOTS: AvailabilitySlot[] = [
  slot("s1", "1", 1, 14, "online"),
  slot("s1b", "1", 3, 10, "online"),
  slot("s1c", "1", 5, 16, "offline"),
  slot("s2", "2", 1, 11, "online"),
  slot("s2b", "2", 4, 15, "online"),
  slot("s2c", "2", 6, 9, "offline"),
  slot("s3", "3", 2, 18, "online"),
  slot("s3b", "3", 4, 20, "online"),
  slot("s3c", "3", 7, 17, "online"),
  slot("s4", "4", 1, 7, "offline"),
  slot("s4b", "4", 3, 8, "offline"),
  slot("s4c", "4", 6, 7, "offline"),
  slot("s5", "5", 2, 16, "offline"),
  slot("s5b", "5", 4, 17, "offline"),
  slot("s5c", "5", 7, 9, "offline"),
  slot("s6", "6", 1, 6, "offline"),
  slot("s6b", "6", 3, 7, "offline"),
  slot("s6c", "6", 5, 8, "offline"),
  slot("s7", "7", 2, 17, "online"),
  slot("s7b", "7", 4, 19, "offline"),
  slot("s7c", "7", 6, 11, "online"),
  slot("s8", "8", 1, 16, "online"),
  slot("s8b", "8", 3, 18, "offline"),
  slot("s8c", "8", 5, 15, "online"),
  slot("s9", "9", 2, 10, "online"),
  slot("s9b", "9", 5, 11, "offline"),
  slot("s9c", "9", 7, 16, "online"),
  slot("s10", "10", 1, 6, "online"),
  slot("s10b", "10", 3, 7, "offline"),
  slot("s10c", "10", 5, 8, "online"),
  slot("s11", "11", 2, 7, "online"),
  slot("s11b", "11", 4, 8, "online"),
  slot("s11c", "11", 6, 6, "online"),
  slot("s12", "12", 1, 9, "online"),
  slot("s12b", "12", 3, 10, "offline"),
  slot("s12c", "12", 7, 9, "online"),
  slot("s13", "13", 2, 14, "online"),
  slot("s13b", "13", 4, 16, "offline"),
  slot("s13c", "13", 6, 18, "online"),
  slot("s14", "14", 1, 11, "online"),
  slot("s14b", "14", 3, 12, "offline"),
  slot("s14c", "14", 5, 10, "online"),
  slot("s15", "15", 2, 13, "online"),
  slot("s15b", "15", 4, 15, "online"),
  slot("s15c", "15", 7, 14, "online"),
  slot("s16", "16", 1, 8, "offline"),
  slot("s16b", "16", 3, 9, "online"),
  slot("s16c", "16", 5, 7, "offline"),
  slot("s17", "17", 2, 6, "online"),
  slot("s17b", "17", 4, 7, "offline"),
  slot("s17c", "17", 6, 8, "online"),
  slot("s18", "18", 1, 10, "online"),
  slot("s18b", "18", 3, 11, "online"),
  slot("s18c", "18", 7, 10, "online"),
];

// ── Query Hooks ───────────────────────────────────────────────────────────────

export function useListInstructors(category?: InstructorCategory) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<InstructorProfile[]>({
    queryKey: ["instructors", category],
    queryFn: async () => {
      void actor;
      void isFetching;
      let results = SAMPLE_INSTRUCTORS;
      if (category) results = results.filter((i) => i.category === category);
      return results;
    },
    enabled: true,
  });
}

export function useInstructorProfile(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<InstructorProfile | null>({
    queryKey: ["instructor", id],
    queryFn: async () => {
      void actor;
      void isFetching;
      return SAMPLE_INSTRUCTORS.find((i) => i.id === id) ?? null;
    },
    enabled: !!id,
  });
}

export function useAvailabilitySlots(instructorId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AvailabilitySlot[]>({
    queryKey: ["slots", instructorId],
    queryFn: async () => {
      void actor;
      void isFetching;
      return SAMPLE_SLOTS.filter(
        (s) => s.instructorId === instructorId && !s.isBooked,
      );
    },
    enabled: !!instructorId,
  });
}

export function useMyBookingsAsStudent() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Booking[]>({
    queryKey: ["my-bookings-student"],
    queryFn: async () => {
      void actor;
      void isFetching;
      return [];
    },
    enabled: !isFetching,
  });
}

export function useMyBookingsAsInstructor() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Booking[]>({
    queryKey: ["my-bookings-instructor"],
    queryFn: async () => {
      void actor;
      void isFetching;
      return [];
    },
    enabled: !isFetching,
  });
}

export function useInstructorReviews(instructorId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Review[]>({
    queryKey: ["reviews", instructorId],
    queryFn: async () => {
      void actor;
      void isFetching;
      return [];
    },
    enabled: !!instructorId,
  });
}

export function useIsApproved() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["is-approved"],
    queryFn: async () => {
      if (!actor || isFetching) return false;
      return true;
    },
    enabled: !isFetching,
  });
}

export function useIsRegistered() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["is-registered"],
    queryFn: async () => {
      if (!actor || isFetching) return false;
      try {
        return await actor.isRegistered();
      } catch {
        return false;
      }
    },
    enabled: !isFetching,
  });
}

export function useGetMyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["my-profile"],
    queryFn: async () => {
      if (!actor || isFetching) return null;
      try {
        return await actor.getMyProfile();
      } catch {
        return null;
      }
    },
    enabled: !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor || isFetching) return false;
      try {
        return await actor.isCallerAdmin();
      } catch {
        return false;
      }
    },
    enabled: !isFetching,
  });
}

// ── Mutation Hooks ────────────────────────────────────────────────────────────

export function useCreateBooking() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      instructorId: string;
      slotId: string;
      sessionMode: string;
      notes: string;
    }) => {
      void actor;
      void params;
      return { success: true };
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["my-bookings-student"] });
      void qc.invalidateQueries({ queryKey: ["slots"] });
    },
  });
}

export function useCancelBooking() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (bookingId: string) => {
      void actor;
      void bookingId;
      return { success: true };
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["my-bookings-student"] });
      void qc.invalidateQueries({ queryKey: ["my-bookings-instructor"] });
    },
  });
}

export function useConfirmBooking() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (bookingId: string) => {
      void actor;
      void bookingId;
      return { success: true };
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["my-bookings-instructor"] });
    },
  });
}

export function useSubmitReview() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      bookingId: string;
      instructorId: string;
      rating: number;
      comment: string;
    }) => {
      void actor;
      void params;
      return { success: true };
    },
    onSuccess: (_data, variables) => {
      void qc.invalidateQueries({
        queryKey: ["reviews", variables.instructorId],
      });
    },
  });
}

export function useAddAvailabilitySlot() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      instructorId: string;
      startTime: number;
      endTime: number;
      sessionMode: string;
    }) => {
      void actor;
      void params;
      return { success: true };
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["slots"] });
    },
  });
}

export function useRemoveAvailabilitySlot() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (slotId: string) => {
      void actor;
      void slotId;
      return { success: true };
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["slots"] });
    },
  });
}

export function useSaveInstructorProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: Partial<InstructorProfile>) => {
      void actor;
      void profile;
      return { success: true };
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["instructors"] });
    },
  });
}

export function useSignUp() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      name: string;
      email: string;
      role: "student" | "instructor" | "admin";
      bio?: string;
      phone?: string;
      city?: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.signUp(
        params.name,
        params.email,
        params.role as never,
        params.bio ?? null,
        params.phone ?? null,
        params.city ?? null,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["my-profile"] });
      void qc.invalidateQueries({ queryKey: ["is-registered"] });
    },
  });
}

// ── Video session signaling (mock — mirrors real backend interface) ─────────────
export type VideoSignal = {
  type: "offer" | "answer" | "ice";
  payload: string;
  from: string;
  roomId: string;
  ts: number;
};

// In-memory signal bus shared with use-video-session hook
const videoRooms = new Map<string, VideoSignal[]>();

export function createVideoRoom(bookingId: string): string {
  const roomId = `room-${bookingId}`;
  if (!videoRooms.has(roomId)) videoRooms.set(roomId, []);
  return roomId;
}

export function sendSignalToRoom(signal: VideoSignal): void {
  const existing = videoRooms.get(signal.roomId) ?? [];
  videoRooms.set(signal.roomId, [...existing, signal]);
}

export function pollRoomSignals(roomId: string, since: number): VideoSignal[] {
  return (videoRooms.get(roomId) ?? []).filter((s) => s.ts > since);
}

export function useVideoRoom(bookingId: string) {
  const { actor } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["video-room", bookingId],
    queryFn: async () => {
      void actor;
      return createVideoRoom(bookingId);
    },
    enabled: !!bookingId,
  });
}
