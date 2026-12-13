import { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, PlayCircle, BookOpen, Sparkles, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { db, auth } from '../lib/db';
import { Course, Lesson } from '../lib/types';

interface LessonPlayerProps {
  courseId: string;
  onBackToCatalog: () => void;
  onOpenDashboard: () => void;
}

export function LessonPlayer({ courseId, onBackToCatalog, onOpenDashboard }: LessonPlayerProps) {
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadCourseData() {
      try {
        const c = await db.get('courses', courseId);
        if (isMounted && c) setCourse(c as Course);

        const lRes = await db.query('lessons', {
          where: { courseId }
        });
        if (isMounted && lRes.rows) {
          const sorted = (lRes.rows as Lesson[]).sort((a, b) => a.order - b.order);
          setLessons(sorted);
          if (sorted.length > 0) {
            setCurrentLesson(sorted[0]);
          }
        }

        const me = await auth.me();
        if (isMounted && me && me.user && me.user.profile && me.user.profile.completedLessons) {
          setCompletedLessonIds(me.user.profile.completedLessons);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadCourseData();
    return () => {
      isMounted = false;
    };
  }, [courseId]);

  const toggleLessonComplete = async (lessonId: string) => {
    let updated: string[];
    if (completedLessonIds.includes(lessonId)) {
      updated = completedLessonIds.filter(id => id !== lessonId);
    } else {
      updated = [...completedLessonIds, lessonId];
    }
    setCompletedLessonIds(updated);

    try {
      const me = await auth.me();
      if (me && me.user) {
        const currentProfile = me.user.profile || {};
        await db.update('users', me.user.id, {
          profile: {
            ...currentProfile,
            completedLessons: updated
          }
        });
      }
    } catch (err) {
      console.error('Error updating completed lessons', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] p-12 text-center space-y-4" dir="rtl">
        <h2 className="text-xl font-bold text-neutral-800">دوره مورد نظر یافت نشد.</h2>
        <button 
          onClick={onBackToCatalog}
          className="px-6 py-2.5 rounded-xl bg-[#6C5CE7] text-white text-xs font-bold"
        >
          بازگشت به کاتالوگ دوره‌ها
        </button>
      </div>
    );
  }

  const completedCount = lessons.filter(l => completedLessonIds.includes(l.id)).length;
  const progressPercent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col pt-20" dir="rtl">
      
      {/* Top Navbar for Player */}
      <div className="bg-white border-b border-neutral-200 px-4 sm:px-8 py-3 flex items-center justify-between sticky top-16 z-30">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBackToCatalog}
            className="flex items-center gap-1.5 text-xs font-bold text-neutral-600 hover:text-[#6C5CE7] bg-neutral-100 px-3 py-2 rounded-xl transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>کاتالوگ</span>
          </button>
          <div>
            <span className="text-[10px] text-[#6C5CE7] font-bold block">پلیر اختصاصی باروین آکادمی</span>
            <h1 className="text-sm sm:text-base font-black text-neutral-900">{course.title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <div className="text-start">
              <span className="text-[10px] text-neutral-500 block">پیشرفت دوره</span>
              <span className="text-xs font-black text-[#6C5CE7]">{progressPercent}% تکمیل شده</span>
            </div>
            <div className="w-24 h-2 bg-neutral-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#6C5CE7] transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <button 
            onClick={onOpenDashboard}
            className="px-4 py-2 rounded-xl bg-[#6C5CE7] text-white text-xs font-bold hover:bg-[#6C5CE7] transition shadow-md shadow-[#6C5CE7]/20 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>داشبورد من</span>
          </button>
        </div>
      </div>

      {/* Main Player Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row relative">
        
        {/* Video & Current Lesson Area */}
        <div className="flex-1 p-4 sm:p-8 space-y-6 overflow-y-auto">
          {currentLesson ? (
            <div className="space-y-6 max-w-4xl mx-auto">
              
              {/* Video Player Mock / Container */}
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl border border-neutral-800 flex items-center justify-center group">
                <img 
                  src={course.coverImage} 
                  alt={currentLesson.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 blur-[2px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                <div className="relative z-10 text-center space-y-3 p-6">
                  <button 
                    onClick={() => toggleLessonComplete(currentLesson.id)}
                    className="w-16 h-16 rounded-full bg-[#6C5CE7] text-white flex items-center justify-center mx-auto shadow-2xl hover:scale-110 transition duration-300"
                    title="پخش ویدیوی آموزشی"
                  >
                    <PlayCircle className="w-8 h-8" />
                  </button>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{currentLesson.title}</h3>
                  <p className="text-xs text-[#A29BFE]">مدت زمان: {currentLesson.duration}</p>
                </div>
              </div>

              {/* Lesson Details & Checkbox */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-100">
                  <div>
                    <span className="text-xs font-bold text-[#F8F9FA] bg-[#A29BFE]/20 px-3 py-1 rounded-full">
                      درس شماره {currentLesson.order}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mt-2">
                      {currentLesson.title}
                    </h2>
                  </div>

                  <button
                    onClick={() => toggleLessonComplete(currentLesson.id)}
                    className={`px-5 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition shadow-sm ${
                      completedLessonIds.includes(currentLesson.id)
                        ? 'bg-[#F8F9FA] text-[#6C5CE7] border border-[#A29BFE]'
                        : 'bg-[#6C5CE7] text-white hover:bg-[#6C5CE7] shadow-[#6C5CE7]/30'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {completedLessonIds.includes(currentLesson.id) ? 'این درس تکمیل شد (تغییر وضعیت)' : 'علامت‌گذاری به عنوان تکمیل‌شده'}
                    </span>
                  </button>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-black text-neutral-800">خلاصه و نکات کلیدی درس:</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed bg-[#F8F9FA] p-5 rounded-2xl border border-neutral-200">
                    {currentLesson.summary}
                  </p>
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-neutral-500">درسی برای این دوره ثبت نشده است.</p>
            </div>
          )}
        </div>

        {/* Sidebar Curriculum */}
        <div className={`w-full lg:w-96 bg-white border-s border-neutral-200 flex flex-col transition-all duration-300 ${sidebarOpen ? '' : 'lg:w-16'}`}>
          <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-[#F8F9FA]">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#6C5CE7]" />
              <span className="text-sm font-black text-neutral-900">سرفصل‌های دوره</span>
            </div>
            <span className="text-xs font-bold text-neutral-500">
              {lessons.length} درس
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-neutral-100">
            {lessons.map((lesson, idx) => {
              const isSelected = currentLesson?.id === lesson.id;
              const isCompleted = completedLessonIds.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => setCurrentLesson(lesson)}
                  className={`w-full p-4 text-start flex items-start gap-3 transition ${
                    isSelected ? 'bg-[#A29BFE]/20 border-s-4 border-[#6C5CE7]' : 'hover:bg-neutral-50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                    isCompleted ? 'bg-[#6C5CE7] text-white' : 'bg-neutral-200 text-neutral-700'
                  }`}>
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <h4 className={`text-xs font-bold line-clamp-1 ${isSelected ? 'text-[#6C5CE7]' : 'text-neutral-800'}`}>
                      {lesson.title}
                    </h4>
                    <span className="text-[10px] text-neutral-400 block">{lesson.duration}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
