export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: string;
  duration: string;
  instructor: string;
  price: number; // in Toman
  image: string;
  lessons_count: number;
  rating: number;
  tags: string[];
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  duration: string;
  video_url: string;
  summary: string;
  order_index: number;
}

export interface UserProgress {
  id: string;
  user_id: string;
  course_id: string;
  lesson_id: string;
  completed: boolean;
  completed_at?: string;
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
  status: 'pending' | 'approved' | 'rejected';
  admin_note?: string;
  created_at: string;
}

export interface MentorBooking {
  id: string;
  user_id: string;
  user_name: string;
  mentor_name: string;
  topic: string;
  scheduled_date: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  status: 'active' | 'suspended';
  profile: {
    occupation: string;
    idea: string;
    streak_days?: number;
  };
  created_at: string;
}
