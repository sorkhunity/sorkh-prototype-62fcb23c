export type Role = "owner" | "admin" | "member";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "active" | "suspended";
  profile?: {
    occupation?: string;
    idea?: string;
  };
  created_at?: string;
  updated_at?: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: string;
  price: number; // in Toman
  duration: string;
  image: string;
  instructor: string;
  rating: number;
  students_count: number;
  created_at?: string;
  updated_at?: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  duration: string;
  video_url: string;
  summary: string;
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface LessonProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  course_id: string;
  completed: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface PurchaseRequest {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  plan_id: string;
  plan_name: string;
  amount: number;
  currency: string;
  status: "pending" | "approved" | "rejected";
  admin_note?: string;
  created_at?: string;
  updated_at?: string;
}

export interface MentorBooking {
  id: string;
  user_id: string;
  user_name: string;
  mentor_name: string;
  topic: string;
  slot_time: string;
  status: "scheduled" | "completed" | "cancelled";
  created_at?: string;
  updated_at?: string;
}
