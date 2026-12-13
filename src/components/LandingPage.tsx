import { useState } from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  CheckCircle, 
  Star, 
  Terminal, 
  Cpu, 
  Zap, 
  Users, 
  BookOpen, 
  Check, 
  ShieldAlert,
  GraduationCap
} from 'lucide-react';
import { db, auth } from '../lib/db';

interface LandingPageProps {
  currentUser: any;
  onNavigate: (route: string) => void;
  onOpenAuth: () => void;
  onSelectCourse: (courseId: string) => void;
}

export function LandingPage({ currentUser, onNavigate, onOpenAuth, onSelectCourse }: LandingPageProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [purchaseMessage, setPurchaseMessage] = useState<string | null>(null);

  const plans = [
    {
      id: 'starter',
      name: 'مسیر شروع رایگان',
      priceMonthly: 0,
      priceYearly: 0,
      description: 'مناسب برای آشنایی با هوش مصنوعی و اولین پروژه',
      features: [
        'دسترسی به ۳ دوره مقدماتی Vibe Coding',
        'محیط تمرین آنلاین تمرینات هوش مصنوعی',
        'عضویت در جامعه دیسکورد باروین',
        'پشتیبانی انجمن'
      ],
      badge: 'رایگان'
    },
    {
      id: 'pro',
      name: 'حرفه‌ای (ویژه توسعه‌دهندگان)',
      priceMonthly: 490000,
      priceYearly: 4900000,
      description: 'کامل‌ترین پکیج برای ساخت و انتشار نرم‌افزار حرفه‌ای با AI',
      features: [
        'دسترسی نامحدود به تمامی دوره‌ها و کارگاه‌ها',
        'پروژه‌های واقعی (SaaS، اپ موبایل، هوش مصنوعی)',
        'بررسی کد و راهنمایی هوش مصنوعی اختصاصی',
        'گواهی‌نامه معتبر پایان دوره باروین',
        'جلسات پرسش و پاسخ زنده هفتگی'
      ],
      badge: 'محبوب‌ترین',
      popular: true
    },
    {
      id: 'vip',
      name: 'منتورینگ VIP و کارآفرینی',
      priceMonthly: 1290000,
      priceYearly: 12900000,
      description: 'برای کسانی که می‌خواهند استارتاپ خود را با هوش مصنوعی راه بیندازند',
      features: [
        'تمام امکانات پلن حرفه‌ای',
        '۲ جلسه مشاوره خصوصی ماهانه با مربیان ارشد',
        'راهنمایی مستقیم معماری نرم‌افزار و بیزینس',
        'معرفی به سرمایه‌گذاران و شتاب‌دهنده‌ها',
        'پشتیبانی اختصاصی VIP'
      ],
      badge: 'ویژه استارتاپ‌ها'
    }
  ];

  const handlePurchase = async (plan: any) => {
    if (!currentUser) {
      onOpenAuth?.();
      return;
    }

    if (plan.priceMonthly === 0) {
      onNavigate?.('/catalog');
      return;
    }

    try {
      setPurchaseLoading(true);
      const amount = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;
      await auth.purchasePlan({
        planId: plan.id,
        planName: `${plan.name} (${billingCycle === 'monthly' ? 'ماهانه' : 'سالانه'})`,
        amount: amount,
        currency: 'تومان'
      });
      setPurchaseMessage(`درخواست خرید ${plan.name} با موفقیت ثبت شد. به زودی توسط ادمین تأیید خواهد شد.`);
      setTimeout(() => setPurchaseMessage(null), 6000);
    } catch (err: any) {
      alert('خطا در ثبت درخواست خرید: ' + (err.message || 'لطفاً دوباره تلاش کنید'));
    } finally {
      setPurchaseLoading(false);
    }
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#6C5CE7] to-[#5b4be2] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-start">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs font-bold text-[#A29BFE] backdrop-blur border border-white/20">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>انقلاب Vibe Coding در ایران؛ نیازی به کدنویسی سنتی خط به خط نیست</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2]">
              با هوش مصنوعی، <br />
              <span className="text-amber-300 underline decoration-amber-300/40 underline-offset-8">برنامه‌نویس و سازنده</span> محصول خود شوید
            </h1>
            
            <p className="text-lg text-[#A29BFE] leading-relaxed max-w-2xl">
              در باروین آکادمی یاد می‌گیرید چگونه ایده‌های ذهنی‌تان را با ابزارهای هوش مصنوعی (مانند Cursor، Claude و GPT) به اپلیکیشن‌های کامل، سایت‌های مدرن و استارتاپ‌های درآمدزا تبدیل کنید.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate?.('/catalog')}
                className="px-8 py-4 bg-white text-[#6C5CE7] hover:bg-[#F8F9FA] rounded-2xl font-black text-base shadow-2xl transition transform hover:scale-105 flex items-center gap-2"
              >
                <span>مشاهده دوره‌های آموزشی</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              {!currentUser && (
                <button
                  onClick={onOpenAuth}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold text-base transition border border-white/30 backdrop-blur"
                >
                  ثبت‌نام رایگان در آکادمی
                </button>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <p className="text-3xl font-black text-white">۱,۲۵۰+</p>
                <p className="text-xs text-[#A29BFE] mt-1">دانشجوی فعال</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">۴۵+</p>
                <p className="text-xs text-[#A29BFE] mt-1">پروژه واقعی ساخته شده</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">۹۸٪</p>
                <p className="text-xs text-[#A29BFE] mt-1">رضایت دانشجویان</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img 
                src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                alt="آموزش Vibe Coding در باروین آکادمی"
                className="w-full h-[420px] object-cover transform hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="bg-[#6C5CE7] text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-2">کارگاه ویژه</span>
                <h3 className="text-white font-bold text-xl">ساخت کامل یک SaaS با هوش مصنوعی در ۳ ساعت</h3>
                <p className="text-xs text-neutral-300 mt-1">مدرس: مهندس سارا باروین و علی رضایی</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Banner */}
      {purchaseMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 shadow-sm animate-in fade-in">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <p className="text-sm font-medium">{purchaseMessage}</p>
          </div>
        </div>
      )}

      {/* Persona Highlights (Sara & Ali) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-[#6C5CE7] bg-[#A29BFE]/20 px-3 py-1 rounded-full">مربیان با تجربه</span>
          <h2 className="text-3xl font-black text-neutral-900">چرا یادگیری با باروین آکادمی؟</h2>
          <p className="text-sm text-neutral-500 max-w-xl mx-auto">
            ما مسیر میانبر یادگیری هوش مصنوعی را برای شما هموار کرده‌ایم تا بدون نیاز به سال‌ها کدنویسی طاقت‌فرسا، ایده‌هایتان را خلق کنید.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm flex gap-6 items-start">
            <div className="w-16 h-16 rounded-2xl bg-[#6C5CE7]/10 text-[#6C5CE7] flex items-center justify-center shrink-0 font-black text-2xl">
              س
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-neutral-900">سارا باروین — متخصص معماری هوش مصنوعی</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                «در دنیای جدید، هوش مصنوعی برنامه‌نویس اول است و شما رهبر ارکستر هستید. در دوره‌های من یاد می‌گیرید چطور دقیق‌ترین پرامپت‌ها را بنویسید تا کدی تمیز و استاندارد تحویل بگیرید.»
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-[#6C5CE7]">
                <Check className="w-4 h-4" />
                <span>طراح بیش از ۳۰ محصول SaaS موفق</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm flex gap-6 items-start">
            <div className="w-16 h-16 rounded-2xl bg-[#6C5CE7]/10 text-[#6C5CE7] flex items-center justify-center shrink-0 font-black text-2xl">
              ع
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-neutral-900">علی رضایی — طراح محصول و منتقد کد</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                «هدف ما این است که هر ایده‌ای که در سر دارید ظرف چند روز به یک نسخه کارآمد (MVP) تبدیل شود. با متدهای Vibe Coding زمان ساخت نرم‌افزار تا ۹۰٪ کاهش می‌یابد.»
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-[#6C5CE7]">
                <Check className="w-4 h-4" />
                <span>مشاور استارتاپ‌های هوش مصنوعی</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-[#6C5CE7] bg-[#A29BFE]/20 px-3 py-1 rounded-full">دوره‌های برگزیده</span>
            <h2 className="text-3xl font-black text-neutral-900 mt-2">مسیرهای یادگیری پرمخاطب</h2>
          </div>
          <button
            onClick={() => onNavigate?.('/catalog')}
            className="text-sm font-bold text-[#6C5CE7] hover:underline flex items-center gap-1"
          >
            <span>مشاهده همه دوره‌ها</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              id: 'course-1',
              title: 'صفر تا صد Vibe Coding با Claude و Cursor',
              category: 'هوش مصنوعی و توسعه',
              level: 'مقدماتی تا پیشرفته',
              duration: '۱۲ ساعت',
              lessons: 14,
              rating: 4.9,
              image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
            },
            {
              id: 'course-2',
              title: 'ساخت و انتشار SaaS درآمدزا در ۷ روز',
              category: 'بیزینس و استارتاپ',
              level: 'متوسط',
              duration: '۸ ساعت',
              lessons: 10,
              rating: 4.8,
              image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
            },
            {
              id: 'course-3',
              title: 'طراحی رابط کاربری مدرن با هوش مصنوعی',
              category: 'طراحی محصول',
              level: 'مقدماتی',
              duration: '۶ ساعت',
              lessons: 9,
              rating: 4.9,
              image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg'
            }
          ].map((course) => (
            <div 
              key={course.id}
              onClick={() => onSelectCourse?.(course.id)}
              className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-xl transition cursor-pointer group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#6C5CE7]">
                  {course.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>{course.level}</span>
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {course.rating}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-neutral-900 group-hover:text-[#6C5CE7] transition">
                    {course.title}
                  </h3>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-neutral-600">
                  <span>{course.lessons} درس و پروژه</span>
                  <span>{course.duration} آموزش ویدئویی</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-[#6C5CE7] bg-[#A29BFE]/20 px-3 py-1 rounded-full">تعرفه‌ها و پلن‌ها</span>
          <h2 className="text-3xl font-black text-neutral-900">سرمایه‌گذاری روی آینده شغلی خود</h2>
          <p className="text-sm text-neutral-500 max-w-xl mx-auto">
            پلن مناسب خود را انتخاب کنید و همین امروز به جمع سازندگان نرم‌افزار با هوش مصنوعی بپیوندید.
          </p>

          <div className="flex items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition ${
                billingCycle === 'monthly' ? 'bg-[#6C5CE7] text-white shadow' : 'bg-neutral-200 text-neutral-700'
              }`}
            >
              پرداخت ماهانه
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                billingCycle === 'yearly' ? 'bg-[#6C5CE7] text-white shadow' : 'bg-neutral-200 text-neutral-700'
              }`}
            >
              <span>پرداخت سالانه</span>
              <span className="bg-amber-400 text-neutral-900 text-[10px] px-1.5 py-0.5 rounded font-black">۲۰٪ تخفیف</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;
            return (
              <div 
                key={plan.id}
                className={`bg-white rounded-3xl p-8 border transition flex flex-col justify-between ${
                  plan.popular ? 'border-[#6C5CE7] shadow-xl ring-2 ring-[#6C5CE7]/20 relative' : 'border-neutral-200 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 right-8 bg-[#6C5CE7] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">{plan.name}</h3>
                    <p className="text-xs text-neutral-500 mt-2">{plan.description}</p>
                  </div>

                  <div className="py-4 border-y border-neutral-100">
                    <span className="text-3xl font-black text-neutral-900">
                      {price === 0 ? 'رایگان' : (price ?? 0).toLocaleString()}
                    </span>
                    {price > 0 && <span className="text-xs text-neutral-500 mr-1.5">تومان / {billingCycle === 'monthly' ? 'ماهانه' : 'سالانه'}</span>}
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs text-neutral-700">
                        <Check className="w-4 h-4 text-[#6C5CE7] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => handlePurchase(plan)}
                    disabled={purchaseLoading}
                    className={`w-full py-3.5 rounded-2xl text-sm font-bold transition shadow-md ${
                      plan.popular 
                        ? 'bg-[#6C5CE7] hover:bg-[#5b4be2] text-white shadow-[#6C5CE7]/30' 
                        : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                    }`}
                  >
                    {price === 0 ? 'شروع رایگان یادگیری' : 'خرید اشتراک و ثبت درخواست'}
                  </button>
                  <p className="text-[10px] text-center text-neutral-400 mt-2">تأیید سریع توسط تیم پشتیبانی</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-[#6C5CE7] bg-[#A29BFE]/20 px-3 py-1 rounded-full">پرسش‌های متداول</span>
          <h2 className="text-3xl font-black text-neutral-900">هرآنچه باید درباره باروین آکادمی بدانید</h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'آیا برای شرکت در دوره‌ها نیاز به دانش قبلی برنامه‌نویسی دارم؟',
              a: 'خیر! فلسفه Vibe Coding دقیقاً بر این مبناست که هوش مصنوعی کدها را می‌نویسد و شما با پرامپت‌نویسی و هدایت منطقی، نرم‌افزار خود را می‌سازید. دوره‌های مقدماتی از صفرِ صفر شروع می‌شوند.'
            },
            {
              q: 'روند تأیید اشتراک و خرید پلن‌ها چگونه است؟',
              a: 'پس از انتخاب پلن و ثبت درخواست، درخواست شما بلافاصله در سیستم ثبت شده و وضعیت آن به «در انتظار تأیید مدیر» در داشبوردتان تغییر می‌کند. ادمین‌های آکادمی درخواست را بررسی و فعال‌سازی می‌کنند.'
            },
            {
              q: 'چه ابزارهایی در دوره‌ها آموزش داده می‌شوند؟',
              a: 'مهم‌ترین ابزارها شامل Cursor IDE، Claude 3.5 Sonnet، ChatGPT، React، Tailwind CSS و پلتفرم‌های دیتابیس ابری هستند.'
            }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-2">
              <h3 className="font-bold text-base text-neutral-900">{faq.q}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
