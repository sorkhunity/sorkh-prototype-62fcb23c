import { useState, useEffect } from 'react';
import { Search, Filter, BookOpen, Clock, Star, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { db, auth } from '../lib/db';
import { Course } from '../lib/types';

interface CatalogPageProps {
  onSelectCourse: (courseId: string) => void;
  onOpenAuth: () => void;
}

export function CatalogPage({ onSelectCourse, onOpenAuth }: CatalogPageProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [purchasingPlanId, setPurchasingPlanId] = useState<string | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const user = await auth.me();
        if (isMounted) setCurrentUser(user);

        const res = await db.query('courses', {
          order: { field: 'created_at', dir: 'desc' }
        });
        if (isMounted) {
          setCourses(res.rows as Course[]);
        }
      } catch (err) {
        if (isMounted) setError('خطا در دریافت لیست دوره‌ها');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    const unsub = db.subscribe('courses', () => {
      loadData();
    });
    return () => {
      isMounted = false;
      unsub();
    };
  }, []);

  const handlePurchasePlan = async (planId: string, planName: string, amount: number) => {
    if (!currentUser || !currentUser.user) {
      onOpenAuth?.();
      return;
    }

    setPurchasingPlanId(planId);
    setError(null);
    try {
      await auth.purchasePlan({
        planId,
        planName,
        amount,
        currency: 'تومان'
      });
      setPurchaseSuccess(`درخواست خرید اشتراک "${planName}" با موفقیت ثبت شد و در انتظار تأیید ادمین است.`);
      setTimeout(() => setPurchaseSuccess(null), 5000);
    } catch (err: any) {
      setError(err.message || 'خطا در ثبت درخواست خرید');
    } finally {
      setPurchasingPlanId(null);
    }
  };

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.includes(searchQuery) || c.description.includes(searchQuery);
    const matchesCat = selectedCategory === 'all' || c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-16 pt-24 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Banner */}
        <div className="relative bg-[#6C5CE7] text-white rounded-3xl p-8 sm:p-12 overflow-hidden shadow-xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold text-[#A29BFE]">
              <Sparkles className="w-4 h-4" /> کاتالوگ تخصصی Vibe Coding
            </span>
            <h1 className="text-3xl sm:text-4xl font-black">ساخت محصول دیجیتال بدون نیاز به کدنویسی سنتی</h1>
            <p className="text-[#A29BFE] text-base leading-relaxed">
              دوره‌های جامع باروین آکادمی به شما یاد می‌دهند چگونه با ابزارهای هوش مصنوعی ایده‌های خود را در کمتر از ۳۰ روز به نرم‌افزار کامل تبدیل کنید.
            </p>
          </div>
        </div>

        {/* Success/Error Banners */}
        {purchaseSuccess && (
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#A29BFE] text-[#6C5CE7] text-sm font-medium flex items-center gap-3 animate-fade-in shadow-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-[#6C5CE7]" />
            <span>{purchaseSuccess}</span>
          </div>
        )}
        {error && (
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#A29BFE] text-[#6C5CE7] text-sm font-medium flex items-center gap-3 animate-fade-in shadow-sm">
            <AlertCircle className="w-5 h-5 shrink-0 text-[#6C5CE7]" />
            <span>{error}</span>
          </div>
        )}

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-neutral-200">
          <div className="relative w-full md:w-96">
            <Search className="absolute inset-y-0 start-3.5 my-auto w-5 h-5 text-neutral-400" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در دوره‌ها (مثلاً Vibe Coding یا اپلیکیشن)..."
              className="w-full ps-11 pe-4 py-3 bg-[#F8F9FA] border border-neutral-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] text-neutral-800"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            <span className="text-xs font-bold text-neutral-500 whitespace-nowrap flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> دسته‌بندی:
            </span>
            {[
              { id: 'all', label: 'همه دوره‌ها' },
              { id: 'Vibe Coding', label: 'Vibe Coding' },
              { id: 'Mobile', label: 'اپلیکیشن موبایل' },
              { id: 'Business', label: 'کسب‌وکار و ایده' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#6C5CE7] text-white shadow-md shadow-[#6C5CE7]/30'
                    : 'bg-[#F8F9FA] text-neutral-600 hover:bg-[#A29BFE]/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-neutral-200" />
            ))}
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center space-y-4 border border-neutral-200 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#A29BFE]/20 text-[#F8F9FA] flex items-center justify-center mx-auto text-xl font-bold">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-neutral-800">دوره‌ای یافت نشد</h3>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              موردی با معیارهای جستجوی شما مطابقت ندارد. لطفاً عبارت دیگری را امتحان کنید یا فیلترها را تغییر دهید.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => (
              <div 
                key={course.id}
                className="bg-white rounded-3xl overflow-hidden border border-neutral-200 hover:border-[#6C5CE7] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col group"
              >
                {/* Course Cover */}
                <div className="relative h-48 overflow-hidden bg-neutral-100">
                  <img 
                    src={course.coverImage || '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-extrabold text-[#6C5CE7]">
                    {course.category}
                  </span>

                  <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between text-white text-xs font-semibold">
                    <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5 text-[#A29BFE]" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg text-[#6C5CE7]">
                      <Star className="w-3.5 h-3.5 fill-[#6C5CE7]" /> {course.rating}
                    </span>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-neutral-500 font-semibold">
                      <span>سطح: {course.level}</span>
                      <span>{course.lessonsCount} درس ویدیویی</span>
                    </div>
                    <h3 className="text-lg font-black text-neutral-900 group-hover:text-[#6C5CE7] transition">
                      {course.title}
                    </h3>
                    <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-neutral-400 block">هزینه دوره</span>
                      <span className="text-lg font-black text-[#6C5CE7]">
                        {course.price === 0 ? 'رایگان' : `${(course.price ?? 0).toLocaleString('fa-IR')} تومان`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => onSelectCourse?.(course.id)}
                        className="px-4 py-2.5 rounded-xl bg-[#6C5CE7] text-white text-xs font-extrabold hover:bg-[#6C5CE7] transition shadow-md shadow-[#6C5CE7]/20 flex items-center gap-1"
                      >
                        <span>شروع یادگیری</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Membership Plans Section */}
        <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#F8F9FA] bg-[#A29BFE]/20 px-3.5 py-1.5 rounded-full inline-block">
              اشتراک‌های طلایی باروین
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900">سرمایه‌گذاری روی ساخت آینده دیجیتال خود</h2>
            <p className="text-sm text-neutral-600">
              با انتخاب یکی از پلن‌های زیر، به تمامی دوره‌های Vibe Coding و جلسات منتورینگ اختصاصی دسترسی پیدا کنید.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {[
              {
                id: 'plan_basic',
                name: 'پلن پایه',
                price: 490000,
                desc: 'مناسب برای شروع یادگیری Vibe Coding و آشنایی با ابزارها',
                features: ['دسترسی به دوره‌های مقدماتی', 'جامعه کاربران و پشتیبانی', 'گواهی پایان دوره']
              },
              {
                id: 'plan_pro',
                name: 'پلن تخصصی (ویژه)',
                price: 1900000,
                popular: true,
                desc: 'مناسب برای کارآفرینان و مدیرانی که می‌خواهند محصول کامل بسازند',
                features: ['دسترسی کامل به تمامی دوره‌ها', '۳ جلسه مشاوره اختصاصی با منتور', 'اولویت بررسی ایده در کوچینگ گروهی']
              },
              {
                id: 'plan_mentor',
                name: 'بسته منتورینگ ویژه',
                price: 400000,
                desc: 'جلسات حل چالش و بازبینی کد با متخصصین ارشد Vibe Coding',
                features: ['۲ ساعت جلسه خصوصی ۱ به ۱', 'بررسی معماری محصول', 'راهنمای انتشار در مارکت‌پلیس']
              }
            ].map((plan) => (
              <div 
                key={plan.id}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.popular 
                    ? 'bg-[#6C5CE7] text-white shadow-xl scale-105 border-2 border-white/40' 
                    : 'bg-[#F8F9FA] text-neutral-900 border border-neutral-200'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 start-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#6C5CE7] text-neutral-900 text-xs font-extrabold shadow-md">
                    محبوب‌ترین انتخاب
                  </span>
                )}

                <div className="space-y-4">
                  <h3 className={`text-xl font-black ${plan.popular ? 'text-white' : 'text-neutral-900'}`}>{plan.name}</h3>
                  <p className={`text-xs leading-relaxed ${plan.popular ? 'text-[#A29BFE]' : 'text-neutral-600'}`}>{plan.desc}</p>
                  
                  <div className="py-2">
                    <span className={`text-2xl sm:text-3xl font-black ${plan.popular ? 'text-white' : 'text-[#6C5CE7]'}`}>
                      {(plan.price ?? 0).toLocaleString('fa-IR')}
                    </span>
                    <span className={`text-xs ms-1 font-bold ${plan.popular ? 'text-[#A29BFE]' : 'text-neutral-500'}`}>تومان / ماه</span>
                  </div>

                  <ul className="space-y-3 pt-2 border-t border-neutral-200/20">
                    {plan.features.map((feat, i) => (
                      <li key={i} className={`text-xs flex items-center gap-2 ${plan.popular ? 'text-white' : 'text-neutral-700'}`}>
                        <ShieldCheck className={`w-4 h-4 shrink-0 ${plan.popular ? 'text-[#6C5CE7]' : 'text-[#6C5CE7]'}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handlePurchasePlan(plan.id, plan.name, plan.price)}
                  disabled={purchasingPlanId === plan.id}
                  className={`w-full mt-8 py-3.5 px-4 rounded-xl text-xs font-extrabold transition shadow-lg flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-white text-[#6C5CE7] hover:bg-neutral-100 shadow-white/20'
                      : 'bg-[#6C5CE7] text-white hover:bg-[#6C5CE7] shadow-[#6C5CE7]/30'
                  }`}
                >
                  {purchasingPlanId === plan.id ? (
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>خرید اشتراک (ثبت درخواست)</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
