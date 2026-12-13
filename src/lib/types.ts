export interface UserProfile {
  occupation?: string;
  idea?: string;
  streak?: number;
  completedLessons?: string[];
  enrolledCourses?: string[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  level: string;
  duration: string;
  coverImage: string;
  lessonsCount: number;
  rating: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl: string;
  order: number;
  summary: string;
}

export interface PurchaseRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  created_at: string;
}

export interface MentorBooking {
  id: string;
  userId: string;
  userName: string;
  mentorName: string;
  topic: string;
  date: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  meetingUrl?: string;
}
