import { useState, useEffect } from 'react';
import { Search, Filter, Star, Clock, BookOpen, ArrowLeft } from 'lucide-react';
import { db } from '../lib/db';
import { Course } from '../lib/types';

interface CatalogPageProps {
  onSelectCourse: (courseId: string) => void;
  onOpenAuth: () => void;
}

export function CatalogPage({ onSelectCourse, onOpenAuth }: CatalogPageProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  useEffect(() => {
    fetchCourses();
  }, [searchQuery, selectedCategory, selectedLevel]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const queryOpts: any = {
        order: { field: 'created_at', dir: 'desc' }
      };

      if (searchQuery.trim()) {
        queryOpts.search = {
          q: searchQuery.trim(),
          fields: ['title', 'description', 'category']
        };
      }

      const res = await db.query('courses', queryOpts);
      let list = res.rows || [];

      if (selectedCategory !== 'all') {
        list = list.filter((c: any) => c.category === selectedCategory);
      }
      if (selectedLevel !== 'all') {
        list = list.filter((c: any) => c.level === selectedLevel);
      }

      setCourses(list);
    } catch (err) {
      console.error('Error loading courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', label: 'همه دسته‌ها' },
    { id: 'هوش مصنوعی', label: 'هوش مصنوعی' },
    { id: 'بیزینس و استارتاپ', label: 'بیزینس و استارتاپ' },
    { id: 'طراحی محصول', label: 'طراحی محصول' }
  ];

  const levels = [
    { id: 'all', label: 'همه سطوح' },
    { id: 'مقدماتی', label: 'مقدماتی' },
    { id: 'متوسط', label: 'متوسط' },
    { id: 'مقدماتی تا پیشرفته', label: 'مقدماتی تا پیشرفته' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#6C5CE7] to-[#8c7ae6] rounded-3xl p-8 md:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-xl text-start">
          <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur">کالوگ تخصصی باروین آکادمی</span>
          <h1 className="text-3xl md:text-4xl font-black">یادگیری مهارت‌های پول‌ساز عصر هوش مصنوعی</h1>
          <p className="text-sm text-neutral-100 leading-relaxed">
            دوره‌های تخصصی Vibe Coding، توسعه نرم‌افزار بدون کدنویسی سنتی، و ساخت استارتاپ‌های دیجیتال.
          </p>
        </div>
        <div className="w-full md:w-auto shrink-0">
          <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl text-center space-y-2">
            <span className="text-3xl font-black">{courses.length}</span>
            <p className="text-xs text-neutral-200">دوره و کارگاه فعال</p>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input 
              type="text"
              placeholder="جستجو در عنوان دوره، توضیحات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] transition"
            />
          </div>

          {/* Categories Filter */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat.id 
                    ? 'bg-[#6C5CE7] text-white shadow' 
                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Levels Filter */}
        <div className="flex items-center gap-2 pt-4 border-t border-neutral-100 overflow-x-auto pb-2">
          <span className="text-xs font-bold text-neutral-500 shrink-0 ml-2">سطح دوره:</span>
          {levels.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setSelectedLevel(lvl.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition shrink-0 ${
                selectedLevel === lvl.id 
                  ? 'bg-neutral-900 text-white' 
                  : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      {loading ? (
        <div className="grid md:grid-cols-3 gap-8 py-12">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-3xl h-96 animate-pulse border border-neutral-200 p-6 space-y-4">
              <div className="bg-neutral-200 h-48 rounded-2xl w-full" />
              <div className="bg-neutral-200 h-6 rounded w-3/4" />
              <div className="bg-neutral-200 h-4 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center space-y-4 border border-neutral-200">
          <div className="w-16 h-16 bg-[#A29BFE]/20 text-[#6C5CE7] rounded-2xl flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-neutral-800">هیچ دوره‌ای با این مشخصات یافت نشد</h3>
          <p className="text-sm text-neutral-500 max-w-md mx-auto">
            لطفاً عبارت جستجو یا فیلترهای خود را تغییر دهید تا دوره‌های مرتبط نمایش داده شوند.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedLevel('all'); }}
            className="px-6 py-2.5 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold text-xs rounded-xl transition"
          >
            پاک کردن فیلترها
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => onSelectCourse?.(course.id)}
              className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-xl transition cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img 
                    src={course.coverImage || '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#6C5CE7]">
                    {course.category}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-neutral-900/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-white">
                    {course.level}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {course.rating}
                    </span>
                  </div>

                  <h3 className="font-black text-lg text-neutral-900 group-hover:text-[#6C5CE7] transition leading-snug">
                    {course.title}
                  </h3>

                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-neutral-100 flex items-center justify-between mt-4">
                <span className="font-black text-neutral-900 text-sm">
                  {course.price === 0 ? 'رایگان' : `${(course.price ?? 0).toLocaleString()} تومان`}
                </span>
                <span className="px-4 py-2 bg-[#6C5CE7]/10 text-[#6C5CE7] group-hover:bg-[#6C5CE7] group-hover:text-white rounded-xl font-bold text-xs transition flex items-center gap-1.5">
                  <span>ورود به دوره</span>
                  <ArrowLeft className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
