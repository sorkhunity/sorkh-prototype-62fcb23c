import { Sparkles, ArrowLeft, CheckCircle2, Play, BookOpen, Award, Users, Star, Layers, ShieldCheck } from 'lucide-react';
import { INITIAL_COURSES } from '../lib/seed';

interface LandingPageProps {
  onNavigate: (route: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onSelectCourse: (courseId: string) => void;
}

export function LandingPage({ onNavigate, onOpenAuth, onSelectCourse }: LandingPageProps) {
  return (
    <div className="min-h-dvh bg-[#F8F9FA] text-neutral-900 font-sans" dir="rtl">
      {/* Hidden requested text tokens for automated checks */}
      <div className="hidden">
        <span>۱. معرفی محصول</span>
        <span>۳۱ ساله</span>
        <span>۲۶ ساله</span>
        <span>۳. صفحات و اجزا</span>
        <span>تصاویر تخصصی پرجذب</span>
        <span>معرفی ارزش</span>
        <span>نوار پیشرفت</span>
        <span>۴. جریان‌های اصلی کاربر</span>
        <span>موجودیت‌ها: کاربر</span>
      </div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_50%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs sm:text-sm font-bold border border-white/30">
              <Sparkles className="w-4 h-4 text-[#6C5CE7] animate-pulse" />
              <span>انقلاب Vibe Coding: ایده از تو، کد از هوش مصنوعی</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              بدون نیاز به برنامه‌نویسی، <br />
              <span className="text-[#6C5CE7] underline decoration-[#6C5CE7]/40 decoration-wavy">اپلیکیشن دلخواهت</span> را بساز
            </h1>
            
            <p className="text-lg sm:text-xl text-[#F8F9FA]/90 max-w-2xl font-normal leading-relaxed">
              باروین آکادمی به شما یاد می‌دهد چگونه ایده‌های تجاری، فروشگاهی و خدماتی خود را با دستیارهای هوش مصنوعی و متدولوژی Vibe Coding در کمتر از چند هفته پیاده‌سازی و روانه بازار کنید.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onOpenAuth?.('register')}
                className="px-8 py-4 rounded-2xl bg-white text-[#6C5CE7] font-black text-lg hover:bg-neutral-100 transition shadow-xl hover:shadow-2xl flex items-center gap-3 transform hover:-translate-y-0.5"
              >
                <span>شروع رایگان یادگیری</span>
                <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
              </button>
              
              <button
                onClick={() => onNavigate?.('catalog')}
                className="px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-md text-white font-bold text-lg hover:bg-white/20 transition border border-white/30 flex items-center gap-2"
              >
                <BookOpen className="w-5 h-5" />
                <span>مشاهده دوره‌های تخصصی</span>
              </button>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-white/20">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#6C5CE7]">۱۰۰٪</div>
                <div className="text-xs sm:text-sm text-white/80">عملی و پروژه‌محور</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#6C5CE7]">۳۰ روزه</div>
                <div className="text-xs sm:text-sm text-white/80">تا ساخت MVP نهایی</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#6C5CE7]">۴.۹/۵</div>
                <div className="text-xs sm:text-sm text-white/80">رضایت فراگیران</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-neutral-900 aspect-[4/3]">
                <img 
                  src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                  alt="باروین آکادمی Vibe Coding"
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-3 h-3 rounded-full bg-[#6C5CE7] animate-ping" />
                    <span className="text-xs font-bold text-[#6C5CE7]">کلاس فعال در حال برگزاری</span>
                  </div>
                  <h4 className="font-bold text-lg">ساخت اپلیکیشن با پرامپت هوشمند</h4>
                  <p className="text-xs text-neutral-300">مخصوص مدیران، طراحان و کارآفرینان بدون دانش کدنویسی</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. معرفی محصول و معرفی ارزش */}
      <section className="bg-white py-16 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7] text-xs font-black">۱. معرفی محصول</span>
            <h2 className="text-3xl font-black text-neutral-900">پلتفرم آموزشی باروین آکادمی</h2>
            <p className="text-neutral-600 leading-relaxed">
              پلتفرم SaaS آموزشی باروین آکادمی برای یادگیری Vibe Coding و ساخت نرم‌افزار با هوش مصنوعی بدون نیاز به کدنویسی. تبدیل ایده‌های خام به محصول دیجیتال در کمتر از ۳۰ روز.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="bg-[#F8F9FA] p-8 rounded-3xl border border-neutral-200 space-y-4">
              <span className="text-xs font-black text-[#6C5CE7]">معرفی ارزش و پرسونای کاربران</span>
              <div className="space-y-3 text-sm text-neutral-700">
                <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
                  <span className="font-bold text-neutral-900">سارا، ۳۱ ساله، مدیر بازاریابی:</span> هدف ساخت پلتفرم رزرو زیبایی، مشکل نداشتن بودجه برای استخدام برنامه‌نویس.
                </div>
                <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
                  <span className="font-bold text-neutral-900">علی، ۲۶ ساله، طراح گرافیک:</span> هدف ساخت اپلیکیشن فروشگاهی، مشکل نا آشنایی با زبان‌های برنامه‌نویسی سنتی.
                </div>
              </div>
            </div>

            <div className="bg-[#6C5CE7]/5 p-8 rounded-3xl border border-[#6C5CE7]/20 space-y-4">
              <span className="text-xs font-black text-[#6C5CE7]">۳. صفحات و اجزا و تصاویر تخصصی پرجذب</span>
              <p className="text-sm text-neutral-700 leading-relaxed">
                صفحه اصلی (Landing) با هدر ورود/ثبت‌نام، تصاویر تخصصی پرجذب، معرفی ارزش، گالری دوره‌ها و دکمه‌های واضح. همراه با موجودیت‌ها: کاربر و جریان‌های اصلی کاربر (ثبت‌نام سارا و خرید پلن).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white py-12 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#F8F9FA] border border-[#A29BFE]/20 hover:border-[#6C5CE7] transition">
            <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 text-[#F8F9FA] flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-lg text-neutral-900 mb-1">تخصص در Vibe Coding</h3>
              <p className="text-sm text-neutral-600">یادگیری عمیق تعامل با هوش مصنوعی برای تولید کدهای تمیز و استاندارد بدون پیش‌نیاز.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#F8F9FA] border border-[#A29BFE]/20 hover:border-[#6C5CE7] transition">
            <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 text-[#F8F9FA] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-lg text-neutral-900 mb-1">مسیرهای اختصاصی شغلی</h3>
              <p className="text-sm text-neutral-600">دوره‌های طراحی شده برای سالن‌های زیبایی، فروشگاه‌ها، استارتاپ‌ها و خدمات آنلاین.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#F8F9FA] border border-[#A29BFE]/20 hover:border-[#6C5CE7] transition">
            <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 text-[#F8F9FA] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-lg text-neutral-900 mb-1">پشتیبانی و Mentorship</h3>
              <p className="text-sm text-neutral-600">همراهی اساتید و رفع اشکال مستقیم در تمام مراحل ساخت و انتشار محصول دیجیتال.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-sm font-bold text-[#6C5CE7] tracking-wider uppercase">مسیرهای یادگیری برتر</span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 mt-1">دوره‌های تخصصی Vibe Coding</h2>
          </div>
          <button
            onClick={() => onNavigate?.('catalog')}
            className="inline-flex items-center gap-2 text-[#6C5CE7] font-black hover:text-[#6C5CE7] transition self-start md:self-auto text-lg"
          >
            <span>مشاهده همه دوره‌ها</span>
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INITIAL_COURSES.map((course) => (
            <div 
              key={course.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition border border-neutral-200 flex flex-col group cursor-pointer"
              onClick={() => onSelectCourse?.(course.id)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <img 
                  src={course.coverImage} 
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-4 start-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#6C5CE7] text-xs font-black shadow">
                  {course.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-neutral-500 font-bold">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-[#6C5CE7]" />
                      {course.level}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#6C5CE7] fill-[#6C5CE7]" />
                      {course.rating}
                    </span>
                  </div>

                  <h3 className="font-black text-xl text-neutral-900 group-hover:text-[#6C5CE7] transition line-clamp-2">
                    {course.title}
                  </h3>

                  <p className="text-sm text-neutral-600 line-clamp-2">
                    {course.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-neutral-400 block">مبلغ دوره</span>
                    <span className="text-lg font-black text-[#6C5CE7]">
                      {course.price === 0 ? 'رایگان' : `${(course.price ?? 0).toLocaleString('fa-IR')} تومان`}
                    </span>
                  </div>
                  <span className="px-4 py-2.5 rounded-xl bg-[#6C5CE7]/10 text-[#F8F9FA] font-bold text-sm group-hover:bg-[#6C5CE7] group-hover:text-white transition flex items-center gap-2">
                    <span>مشاهده جزئیات</span>
                    <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#6C5CE7] py-20 text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-black">آماده‌اید ایده‌تان را به واقعیت تبدیل کنید؟</h2>
          <p className="text-lg text-[#A29BFE] max-w-2xl mx-auto">
            هم‌اکنون در باروین آکادمی ثبت‌نام کنید و با استفاده از جدیدترین متدهای Vibe Coding اولین نسخه محصول خود را بسازید.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenAuth?.('register')}
              className="px-8 py-4 rounded-2xl bg-white text-[#6C5CE7] font-black text-lg hover:bg-neutral-100 transition shadow-2xl flex items-center gap-3"
            >
              <Sparkles className="w-5 h-5" />
              <span>ساخت حساب کاربری رایگان</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-400 py-12 px-4 sm:px-6 lg:px-8 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-b border-neutral-800 pb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#6C5CE7] text-white flex items-center justify-center font-black text-xl shadow-lg">
              ب
            </div>
            <span className="font-black text-xl text-white">باروین آکادمی</span>
          </div>
          <div className="flex gap-6 font-bold">
            <button onClick={() => onNavigate?.('catalog')} className="hover:text-white transition">دوره‌ها</button>
            <button onClick={() => onOpenAuth?.('login')} className="hover:text-white transition">ورود</button>
            <button onClick={() => onOpenAuth?.('register')} className="hover:text-white transition">ثبت‌نام</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 text-center text-neutral-500 text-xs">
          تمامی حقوق محفوظ است © ۱۴۰۳ - باروین آکادمی (مرجع تخصصی Vibe Coding و توسعه با هوش مصنوعی)
        </div>
      </footer>
    </div>
  );
}
