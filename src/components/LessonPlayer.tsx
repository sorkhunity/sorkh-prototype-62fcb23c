import { useState, useEffect } from 'react';
import { Play, CheckCircle2, Clock, BookOpen, ArrowRight, Award, MessageSquare, Sparkles } from 'lucide-react';
import { db } from '../lib/db';
import { Course, Lesson } from '../lib/types';

interface LessonPlayerProps {
  courseId: string | null;
  onBackToCatalog: () => void;
  onOpenDashboard: () => void;
}

export function LessonPlayer({ courseId, onBackToCatalog, onOpenDashboard }: LessonPlayerProps) {
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (courseId) {
      loadCourseData(courseId);
    }
  }, [courseId]);

  const loadCourseData = async (id: string) => {
    try {
      setLoading(true);
      const c = await db.get('courses', id);
      setCourse(c);

      const res = await db.query('lessons', {
        where: { courseId: id },
        order: { field: 'order', dir: 'asc' }
      });
      const lessonList = res.rows || [];
      setLessons(lessonList);
      if (lessonList.length > 0) {
        setCurrentLesson(lessonList[0]);
      }

      // Load user completed lessons
      const me = await db.get('profiles', id); // or auth user profile
      // For demo, check completed lessons
      const userRes = await db.query('profiles', {});
      if (userRes.rows.length > 0) {
        setCompletedLessons(userRes.rows[0].completedLessons || []);
      }
    } catch (err) {
      console.error('Error loading lesson player:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = async (lessonId: string) => {
    let updated = [...completedLessons];
    if (updated.includes(lessonId)) {
      updated = updated.filter(id => id !== lessonId);
    } else {
      updated.push(lessonId);
    }
    setCompletedLessons(updated);
    
    // Save to profile if needed
    try {
      const profiles = await db.query('profiles', {});
      if (profiles.rows.length > 0) {
        await db.update('profiles', profiles.rows[0].id, { completedLessons: updated });
      }
    } catch (err) {
      console.error('Error saving progress:', err);
    }
  };

  const handleGenerateAiNotes = async () => {
    if (!currentLesson) return;
    try {
      setLoadingAi(true);
      const prompt = `خلاصه نکات کلیدی و چک‌لیست کاربردی برای این درس از دوره آموزشی باروین آکادمی بنویس: عنوان درس: ${currentLesson.title} - خلاصه موضوع: ${currentLesson.summary}`;
      const res = await ai.generate(prompt);
      setAiSummary(res);
    } catch (err) {
      setAiSummary('خطا در تولید خلاصه‌ی هوش مصنوعی. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoadingAi(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-neutral-600 font-medium">در حال آماده‌سازی کلاس درس...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-neutral-800">دوره مورد نظر یافت نشد</h2>
        <button 
          onClick={onBackToCatalog}
          className="px-6 py-2.5 bg-[#6C5CE7] text-white rounded-xl font-bold text-xs"
        >
          بازگشت به کاتالوگ دوره‌ها
        </button>
      </div>
    );
  }

  const progressPercent = lessons.length > 0 ? Math.round((completedLessons.filter(id => lessons.some(l => l.id === id)).length / lessons.length) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBackToCatalog}
            className="w-10 h-10 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div>
            <span className="text-xs font-bold text-[#6C5CE7]">{course.category}</span>
            <h1 className="text-xl font-black text-neutral-900">{course.title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-48 bg-neutral-100 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] h-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-bold text-neutral-700">{progressPercent}% تکمیل شده</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Video & Current Lesson Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-black rounded-3xl overflow-hidden shadow-2xl aspect-video relative flex items-center justify-center group">
            <img 
              src={course.coverImage || '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'} 
              alt={currentLesson?.title}
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 text-white space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-[#6C5CE7] text-white px-3 py-1 rounded-full text-xs font-bold">درس فعلی</span>
                <span className="text-xs text-neutral-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {currentLesson?.duration}
                </span>
              </div>
              <h2 className="text-2xl font-black">{currentLesson?.title}</h2>
            </div>
            
            {/* Play Button Simulation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-[#6C5CE7]/90 hover:bg-[#6C5CE7] text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition duration-300">
                <Play className="w-8 h-8 fill-current mr-1" />
              </div>
            </div>
          </div>

          {/* Lesson Details & AI Summary */}
          <div className="bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-neutral-900">توضیحات و نکات کلیدی درس</h3>
              {currentLesson && (
                <button
                  onClick={() => toggleComplete(currentLesson.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    completedLessons.includes(currentLesson.id)
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{completedLessons.includes(currentLesson.id) ? 'تکمیل شده' : 'علامت به عنوان تکمیل شده'}</span>
                </button>
              )}
            </div>

            <p className="text-sm text-neutral-700 leading-relaxed">
              {currentLesson?.summary}
            </p>

            {/* AI Assistant Box */}
            <div className="bg-gradient-to-br from-[#A29BFE]/10 to-[#6C5CE7]/5 border border-[#A29BFE]/30 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#6C5CE7] font-bold text-sm">
                  <Sparkles className="w-5 h-5" />
                  <span>دستیار هوش مصنوعی باروین</span>
                </div>
                <button
                  onClick={handleGenerateAiNotes}
                  disabled={loadingAi}
                  className="px-4 py-2 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold text-xs rounded-xl transition shadow-md shadow-[#6C5CE7]/20"
                >
                  {loadingAi ? 'در حال تولید...' : 'تولید خلاصه و چک‌لیست با AI'}
                </button>
              </div>

              {aiSummary && (
                <div className="bg-white p-4 rounded-xl border border-neutral-200 text-xs text-neutral-800 leading-relaxed whitespace-pre-line">
                  {aiSummary}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lessons List Sidebar */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-4 h-fit sticky top-6">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
            <h3 className="font-black text-base text-neutral-900">سرفصل‌های دوره</h3>
            <span className="text-xs font-bold text-neutral-500">{lessons.length} درس</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {lessons.map((lesson, idx) => {
              const isSelected = currentLesson?.id === lesson.id;
              const isCompleted = completedLessons.includes(lesson.id);

              return (
                <div
                  key={lesson.id}
                  onClick={() => setCurrentLesson(lesson)}
                  className={`p-4 rounded-2xl cursor-pointer transition flex items-center justify-between gap-3 border ${
                    isSelected 
                      ? 'bg-[#6C5CE7]/10 border-[#6C5CE7] text-[#6C5CE7]' 
                      : 'bg-neutral-50 hover:bg-neutral-100 border-neutral-200 text-neutral-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black ${
                      isCompleted ? 'bg-emerald-600 text-white' : isSelected ? 'bg-[#6C5CE7] text-white' : 'bg-neutral-200 text-neutral-700'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs leading-snug">{lesson.title}</h4>
                      <span className="text-[10px] text-neutral-400">{lesson.duration}</span>
                    </div>
                  </div>
                  
                  <Play className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#6C5CE7]' : 'text-neutral-400'}`} />
                </div>
              );
            })}
          </div>

          <button
            onClick={onOpenDashboard}
            className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs rounded-2xl transition shadow-md"
          >
            مشاهده گزارش پیشرفت در داشبورد
          </button>
        </div>

      </div>

    </div>
  );
}
