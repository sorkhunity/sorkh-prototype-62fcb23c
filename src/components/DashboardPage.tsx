import { useState, useEffect } from 'react';
import { Award, Flame, BookOpen, Clock, CheckCircle2, ShoppingBag, Sparkles, ArrowRight, User } from 'lucide-react';
import { db, auth } from '../lib/db';
import { PurchaseRequest, Course } from '../lib/types';

interface DashboardPageProps {
  onOpenCatalog: () => void;
  onOpenPlayer: (courseId: string) => void;
}

export function DashboardPage({ onOpenCatalog, onOpenPlayer }: DashboardPageProps) {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [purchases, setPurchases] = useState<PurchaseRequest[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const me = await auth.me();
      setUser(me.user);

      if (me.user) {
        // Fetch profile
        const profiles = await db.query('profiles', { where: { actor_id: me.actorId } });
        if (profiles.rows.length > 0) {
          setProfile(profiles.rows[0]);
        }

        // Fetch user purchases
        const pRes = await db.query('purchases', { where: { userId: me.user.id } });
        setPurchases(pRes.rows || []);
      }

      // Fetch all courses
      const cRes = await db.query('courses', {});
      setCourses(cRes.rows || []);
    } catch (err) {
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-neutral-600 font-medium">در حال بارگذاری داشبورد یادگیری...</p>
      </div>
    );
  }

  const completedCount = profile?.completedLessons?.length || 0;
  const streak = profile?.streak || 5;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-l from-[#6C5CE7] to-[#A29BFE] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 z-10">
          <div className="flex items-center gap-2 bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
            <Sparkles className="w-4 h-4" />
            <span>پنل یادگیری شخصی باروین</span>
          </div>
          <h1 className="text-3xl font-black">سلام، {user?.name || 'دانشجوی عزیز'}!</h1>
          <p className="text-white/90 text-sm max-w-xl">
            {profile?.occupation ? `شما به عنوان ${profile.occupation} در حال ساخت آینده خود با هوش مصنوعی هستید.` : 'آماده خلق ایده‌های بعدی خود با Vibe Coding هستید؟'}
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-400 text-neutral-900 rounded-2xl flex items-center justify-center font-black shadow-lg">
              <Flame className="w-6 h-6 fill-current" />
            </div>
            <div>
              <span className="text-2xl font-black">{streak} روز</span>
              <p className="text-xs text-white/80">پیوستگی یادگیری (Streak)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-[#6C5CE7]/10 text-[#6C5CE7] rounded-2xl flex items-center justify-center font-bold">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <span className="text-2xl font-black text-neutral-900">{courses.length}</span>
            <p className="text-xs text-neutral-500 font-medium">دوره‌های در دسترس</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center font-bold">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <span className="text-2xl font-black text-neutral-900">{completedCount}</span>
            <p className="text-xs text-neutral-500 font-medium">درس‌های تکمیل شده</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center font-bold">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <div>
            <span className="text-2xl font-black text-neutral-900">{purchases.length}</span>
            <p className="text-xs text-neutral-500 font-medium">درخواست‌های خرید</p>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-neutral-900">دوره‌های شما</h2>
          <button 
            onClick={onOpenCatalog}
            className="text-xs font-bold text-[#6C5CE7] hover:underline flex items-center gap-1"
          >
            <span>مشاهده کاتالوگ کامل</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.slice(0, 3).map((course) => (
            <div 
              key={course.id}
              className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={course.coverImage || '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#6C5CE7]">
                    {course.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-black text-lg text-neutral-900">{course.title}</h3>
                  <p className="text-xs text-neutral-600 line-clamp-2">{course.description}</p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between">
                <span className="text-xs text-neutral-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {course.duration}
                </span>
                <button
                  onClick={() => onOpenPlayer?.(course.id)}
                  className="px-5 py-2.5 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold text-xs rounded-xl transition shadow-md shadow-[#6C5CE7]/20"
                >
                  ادامه یادگیری
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Purchase Requests Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-neutral-900">وضعیت درخواست‌های خرید پلن</h2>
        
        {purchases.length === 0 ? (
          <div className="bg-white p-8 rounded-3xl border border-neutral-200 text-center space-y-3">
            <ShoppingBag className="w-12 h-12 text-neutral-300 mx-auto" />
            <h3 className="font-bold text-neutral-700">شما هنوز درخواست خریدی ثبت نکرده‌اید</h3>
            <p className="text-xs text-neutral-500">برای دسترسی به دوره‌های پیشرفته، یکی از پلن‌های اشتراک را انتخاب کنید.</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm">
            <div className="divide-y divide-neutral-100">
              {purchases.map((p) => (
                <div key={p.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-black text-neutral-900">{p.planName}</h4>
                    <span className="text-xs text-neutral-500">ثبت شده در: {new Date(p.created_at).toLocaleDateString('fa-IR')}</span>
                    {p.adminNote && (
                      <p className="text-xs text-neutral-600 mt-1 bg-neutral-50 p-2 rounded-xl">پاسخ ادمین: {p.adminNote}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-sm text-[#6C5CE7]">{(p.amount ?? 0).toLocaleString()} {p.currency}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      p.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                      p.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {p.status === 'pending' ? 'در انتظار تأیید ادمین' : p.status === 'approved' ? 'تأیید شده' : 'رد شده'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
