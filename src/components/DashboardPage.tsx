import { useState, useEffect } from 'react';
import { Sparkles, Calendar, BookOpen, Flame, CheckCircle2, Clock, Award, Plus, ArrowLeft, Video, Check } from 'lucide-react';
import { db, auth } from '../lib/db';
import { Course, MentorBooking, PurchaseRequest } from '../lib/types';

interface DashboardPageProps {
  onOpenCatalog: () => void;
  onOpenPlayer: (courseId: string) => void;
}

export function DashboardPage({ onOpenCatalog, onOpenPlayer }: DashboardPageProps) {
  const [user, setUser] = useState<any>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [bookings, setBookings] = useState<MentorBooking[]>([]);
  const [purchases, setPurchases] = useState<PurchaseRequest[]>([]);
  const [newTopic, setNewTopic] = useState('');
  const [newDate, setNewDate] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadDashboardData() {
      try {
        const me = await auth.me();
        if (isMounted && me) setUser(me.user);

        const cRes = await db.query('courses', { limit: 10 });
        if (isMounted && cRes.rows) setCourses(cRes.rows as Course[]);

        if (me && me.user) {
          const bRes = await db.query('mentor_bookings', {
            where: { userId: me.user.id }
          });
          if (isMounted && bRes.rows) setBookings(bRes.rows as MentorBooking[]);

          const pRes = await db.query('purchase_requests', {
            where: { userId: me.user.id }
          });
          if (isMounted && pRes.rows) setPurchases(pRes.rows as PurchaseRequest[]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadDashboardData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleBookMentor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim() || !newDate) return;
    setBookingLoading(true);
    setBookingSuccess('');

    try {
      const me = await auth.me();
      if (!me || !me.user) throw new Error('لطفاً وارد شوید.');

      await db.insert('mentor_bookings', {
        userId: me.user.id,
        userName: me.user.name,
        mentorName: 'دکتر آرش باروین (متخصص Vibe Coding)',
        topic: newTopic,
        date: newDate,
        status: 'scheduled',
        meetingUrl: 'https://meet.barvin.academy/live-mentorship'
      });

      const bRes = await db.query('mentor_bookings', {
        where: { userId: me.user.id }
      });
      if (bRes.rows) setBookings(bRes.rows as MentorBooking[]);

      setNewTopic('');
      setNewDate('');
      setBookingSuccess('جلسه منتورینگ با موفقیت رزرو شد!');
    } catch (err: any) {
      console.error(err);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const profile = user?.profile || {};
  const completedLessons = profile.completedLessons || [];
  const streak = profile.streak || 5;

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-24 pb-16 px-4 sm:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-3 z-10 text-start">
            <span className="bg-white/20 text-white text-xs font-bold px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>پلتفرم باروین آکادمی</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-black">
              سلام، {user?.name || 'دانشجوی عزیز'}! 👋
            </h1>
            <p className="text-white/90 text-sm max-w-xl">
              شغل فعلی: <span className="font-bold underline">{profile.occupation || 'کارآفرین'}</span> | ایده شما: <span className="font-bold">{profile.idea || 'ساخت محصول دیجیتال'}</span>
            </p>
          </div>

          <div className="flex items-center gap-4 z-10 bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20">
            <div className="w-12 h-12 rounded-xl bg-[#6C5CE7] text-neutral-900 flex items-center justify-center font-black shadow-lg">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs text-white/80 block">استریک یادگیری</span>
              <span className="text-xl sm:text-2xl font-black">{streak} روز متوالی</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6C5CE7]/10 text-[#F8F9FA] flex items-center justify-center font-bold">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-neutral-500 block">درس‌های تکمیل‌شده</span>
              <span className="text-2xl font-black text-neutral-900">{completedLessons.length} درس</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6C5CE7]/10 text-[#F8F9FA] flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-neutral-500 block">جلسات منتورینگ رزروشده</span>
              <span className="text-2xl font-black text-neutral-900">{bookings.length} جلسه</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6C5CE7]/10 text-[#F8F9FA] flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-neutral-500 block">درخواست‌های اشتراک</span>
              <span className="text-2xl font-black text-neutral-900">{purchases.length} درخواست</span>
            </div>
          </div>
        </div>

        {/* Main Content Sections: Enrolled Courses & Mentor Booking */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* My Courses */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-neutral-900">دوره‌های فعال من</h2>
              <button 
                onClick={onOpenCatalog}
                className="text-xs font-bold text-[#6C5CE7] hover:underline flex items-center gap-1"
              >
                <span>مشاهده کاتالوگ دوره‌ها</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {courses.slice(0, 2).map((course) => (
                <div key={course.id} className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm flex flex-col">
                  <div className="relative aspect-video">
                    <img 
                      src={course.coverImage} 
                      alt={course.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 start-3 bg-[#6C5CE7] text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      {course.category}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-neutral-900 line-clamp-1">{course.title}</h3>
                      <p className="text-xs text-neutral-600 line-clamp-2">{course.description}</p>
                    </div>

                    <button 
                      onClick={() => onOpenPlayer?.(course.id)}
                      className="w-full py-3 rounded-2xl bg-[#6C5CE7] text-white text-xs font-extrabold hover:bg-[#6C5CE7] transition shadow-md shadow-[#6C5CE7]/20 flex items-center justify-center gap-2"
                    >
                      <Video className="w-4 h-4" />
                      <span>ادامه یادگیری و مشاهده ویدیو</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Purchase Requests Status List */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-4">
              <h3 className="text-lg font-black text-neutral-900">وضعیت درخواست‌های خرید پلن</h3>
              {purchases.length === 0 ? (
                <p className="text-xs text-neutral-500 py-4">هنوز درخواست خریدی ثبت نکرده‌اید.</p>
              ) : (
                <div className="space-y-3">
                  {purchases.map(p => (
                    <div key={p.id} className="p-4 rounded-2xl bg-[#F8F9FA] border border-neutral-200 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-black text-neutral-800">{p.planName}</h4>
                        <span className="text-[10px] text-neutral-500">{(p.amount ?? 0).toLocaleString('fa-IR')} {p.currency}</span>
                      </div>
                      <div>
                        {p.status === 'pending' && (
                          <span className="bg-[#F8F9FA] text-[#6C5CE7] text-[10px] font-bold px-3 py-1 rounded-full">
                            در انتظار تأیید ادمین
                          </span>
                        )}
                        {p.status === 'approved' && (
                          <span className="bg-[#F8F9FA] text-[#6C5CE7] text-[10px] font-bold px-3 py-1 rounded-full">
                            تأییدشده و فعال
                          </span>
                        )}
                        {p.status === 'rejected' && (
                          <span className="bg-[#F8F9FA] text-[#6C5CE7] text-[10px] font-bold px-3 py-1 rounded-full">
                            رد شده
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Mentor Booking Column */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6C5CE7] text-white flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-neutral-900">رزرو جلسه منتورینگ</h3>
                  <p className="text-xs text-neutral-500">رفع اشکال ایده با متخصص Vibe Coding</p>
                </div>
              </div>

              {bookingSuccess && (
                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#A29BFE] text-[#6C5CE7] text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{bookingSuccess}</span>
                </div>
              )}

              <form onSubmit={handleBookMentor} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1.5" htmlFor="topic">
                    موضوع یا چالش ایده شما <span className="text-[#6C5CE7]">*</span>
                  </label>
                  <textarea 
                    id="topic"
                    rows={3}
                    required
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    placeholder="مثال: نحوه اتصال دیتابیس یا طراحی صفحه پرداخت اپلیکیشن"
                    className="w-full p-3 bg-[#F8F9FA] border border-neutral-200 rounded-xl text-xs text-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1.5" htmlFor="date">
                    تاریخ پیشنهادی جلسه <span className="text-[#6C5CE7]">*</span>
                  </label>
                  <input 
                    id="date"
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full p-3 bg-[#F8F9FA] border border-neutral-200 rounded-xl text-xs text-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full py-3.5 rounded-2xl bg-[#6C5CE7] text-white text-xs font-extrabold hover:bg-[#6C5CE7] transition shadow-md shadow-[#6C5CE7]/30 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {bookingLoading ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>ثبت رزرو جلسه منتورینگ</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Scheduled Sessions List */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-4">
              <h3 className="text-base font-black text-neutral-900">جلسات رزروشده شما</h3>
              {bookings.length === 0 ? (
                <p className="text-xs text-neutral-500 py-2">هنوز جلسه منتورینگی رزرو نکرده‌اید.</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map(b => (
                    <div key={b.id} className="p-4 rounded-2xl bg-[#F8F9FA] border border-neutral-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#6C5CE7]">{b.mentorName}</span>
                        <span className="text-[10px] bg-[#F8F9FA] text-[#6C5CE7] px-2 py-0.5 rounded-full font-bold">تایید شده</span>
                      </div>
                      <p className="text-xs font-bold text-neutral-800">{b.topic}</p>
                      <div className="flex items-center justify-between text-[10px] text-neutral-500 pt-2 border-t border-neutral-200">
                        <span>تاریخ: {b.date}</span>
                        {b.meetingUrl && (
                          <a href={b.meetingUrl} target="_blank" rel="noreferrer" className="text-[#6C5CE7] font-bold hover:underline">
                            ورود به جلسه آنلاین
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
