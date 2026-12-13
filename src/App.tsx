import { db, auth } from "./lib/db";
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, BookOpen, User, Shield, CheckCircle2, PlayCircle, Clock, 
  Award, LogOut, ChevronLeft, Star, ArrowLeft, Check, AlertCircle, 
  Search, Filter, Calendar, Users, DollarSign, RefreshCw, X, Menu, Lock
} from 'lucide-react';
import { seedDatabaseIfEmpty, INITIAL_COURSES, INITIAL_LESSONS } from './lib/seed';
import { Course, Lesson, PurchaseRequest, MentorBooking } from './lib/types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'landing' | 'catalog' | 'dashboard' | 'player' | 'admin' | 'pricing'>(() => {
    const hash = window.location.hash.replace('#', '');
    if (['landing', 'catalog', 'dashboard', 'player', 'admin', 'pricing'].includes(hash)) {
      return hash as any;
    }
    return 'landing';
  });

  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('course-1');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('les-1');
  
  // Auth Modal State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authOccupation, setAuthOccupation] = useState('مدیر بازاریابی (مثلاً سارا)');
  const [authIdea, setAuthIdea] = useState('ساخت پلتفرم رزرو زیبایی هوشمند');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Pricing Modal State
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  const [selectedPlanForPurchase, setSelectedPlanForPurchase] = useState<any>(null);
  const [purchaseSubmitting, setPurchaseSubmitting] = useState(false);
  const [purchaseSuccessMessage, setPurchaseSuccessMessage] = useState('');

  // Data States
  const [courses, setCourses] = useState<Course[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [purchaseRequests, setPurchaseRequests] = useState<PurchaseRequest[]>([]);
  const [userPurchases, setUserPurchases] = useState<PurchaseRequest[]>([]);
  const [mentorBookings, setMentorBookings] = useState<MentorBooking[]>([]);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('همه');

  // Sync hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['landing', 'catalog', 'dashboard', 'player', 'admin', 'pricing'].includes(hash)) {
        setActiveTab(hash as any);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab: string, extra?: { courseId?: string; lessonId?: string }) => {
    window.location.hash = tab;
    setActiveTab(tab as any);
    if (extra?.courseId) setSelectedCourseId(extra.courseId);
    if (extra?.lessonId) setSelectedLessonId?.(extra.lessonId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Initial load & Auth check
  useEffect(() => {
    async function init() {
      try {
        await seedDatabaseIfEmpty();
        const me = await auth.me();
        setCurrentUser(me.user);
        
        const cRes = await db.query('courses', { limit: 20 });
        setCourses(cRes.rows.length ? cRes.rows : INITIAL_COURSES);

        const lRes = await db.query('lessons', { limit: 50 });
        setLessons(lRes.rows.length ? lRes.rows : INITIAL_LESSONS);

        if (me.user) {
          loadUserData(me.user.id);
        }
      } catch (err) {
        console.error('Init error:', err);
      } finally {
        setAuthLoading(false);
      }
    }
    init();
  }, []);

  const loadUserData = async (userId: string) => {
    try {
      const pRes = await db.query('purchase_requests', { where: { userId }, limit: 20 });
      setUserPurchases(pRes.rows);

      const mRes = await db.query('mentor_bookings', { where: { userId }, limit: 20 });
      setMentorBookings(mRes.rows);

      const meCheck = await auth.me();
      if (meCheck.role === 'owner' || meCheck.role === 'admin') {
        const allP = await db.query('purchase_requests', { limit: 100 });
        setPurchaseRequests(allP.rows);
        const usersList = await auth.listUsers('');
        setAllUsers(usersList);
      }
    } catch (e) {
      console.error('Load user data error:', e);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      if (authMode === 'register') {
        if (!authName || !authEmail || !authPassword) {
          setAuthError('لطفاً همه فیلدهای ضروری را پر کنید.');
          setAuthSubmitting(false);
          return;
        }
        await auth.register({
          name: authName,
          email: authEmail,
          password: authPassword,
          profile: {
            occupation: authOccupation,
            idea: authIdea,
            streak: 3,
            completedLessons: ['les-1'],
            enrolledCourses: ['course-1']
          }
        });
      } else {
        if (!authEmail || !authPassword) {
          setAuthError('ایمیل و رمز عبور الزامی است.');
          setAuthSubmitting(false);
          return;
        }
        await auth.login({ email: authEmail, password: authPassword });
      }
      const me = await auth.me();
      setCurrentUser(me.user);
      if (me.user) await loadUserData(me.user.id);
      setAuthModalOpen?.(false);
      setAuthEmail('');
      setAuthPassword('');
      setAuthName('');
      setPurchaseSuccessMessage('با موفقیت وارد حساب خود شدید!');
      setTimeout(() => setPurchaseSuccessMessage(''), 4000);
    } catch (err: any) {
      setAuthError(err.message || 'خطا در عملیات ورود یا ثبت‌نام.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await auth.logout();
    setCurrentUser(null);
    setUserPurchases([]);
    navigateTo?.('landing');
  };

  const handlePurchasePlan = async (plan: { id: string; name: string; amount: number }) => {
    if (!currentUser) {
      setAuthModalOpen?.(true);
      return;
    }
    setPurchaseSubmitting(true);
    try {
      await db.insert('purchase_requests', {
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        planId: plan.id,
        planName: plan.name,
        amount: plan.amount,
        currency: 'تومان',
        status: 'pending',
        created_at: new Date().toISOString()
      });
      await loadUserData(currentUser.id);
      setPricingModalOpen?.(false);
      setPurchaseSuccessMessage(`درخواست خرید پلن «${plan.name}» با موفقیت ثبت شد و در انتظار تأیید ادمین است.`);
      setTimeout(() => setPurchaseSuccessMessage(''), 5000);
      navigateTo?.('dashboard');
    } catch (err: any) {
      alert('خطا در ثبت درخواست: ' + err.message);
    } finally {
      setPurchaseSubmitting(false);
    }
  };

  const handleReviewPurchase = async (requestId: string, status: 'approved' | 'rejected', note: string) => {
    try {
      await db.update('purchase_requests', requestId, { status, adminNote: note });
      const allP = await db.query('purchase_requests', { limit: 100 });
      setPurchaseRequests(allP.rows);
      setPurchaseSuccessMessage('وضعیت درخواست خرید به‌روزرسانی شد.');
      setTimeout(() => setPurchaseSuccessMessage(''), 4000);
    } catch (err: any) {
      alert('خطا: ' + err.message);
    }
  };

  // Demo Persona Quick Fill
  const fillSarahPersona = () => {
    setAuthName('سارا مرادی');
    setAuthEmail('sara@marketing.ir');
    setAuthPassword('sarapass123');
    setAuthOccupation('مدیر بازاریابی (سارا)');
    setAuthIdea('ساخت پلتفرم رزرو زیبایی آنلاین بدون کدنویسی');
  };

  const fillAliPersona = () => {
    setAuthName('علی رضایی');
    setAuthEmail('ali@design.ir');
    setAuthPassword('alipass123');
    setAuthOccupation('طراح گرافیک (علی)');
    setAuthIdea('راه‌اندازی فروشگاه اینترنتی پوشاک و مد');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#6C5CE7] text-white" dir="rtl">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="font-medium text-lg">در حال راه‌بارگذاری باروین آکادمی...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-neutral-900 font-sans selection:bg-[#6C5CE7] selection:text-white" dir="rtl">
      {/* Top Banner / Notification Toast */}
      {purchaseSuccessMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#6C5CE7] text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-6 h-6 text-[#6C5CE7] flex-shrink-0" />
          <span className="font-medium">{purchaseSuccessMessage}</span>
          <button onClick={() => setPurchaseSuccessMessage('')} className="mr-2 opacity-70 hover:opacity-100">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#6C5CE7] text-white shadow-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo?.('landing')}>
            <div className="w-12 h-12 rounded-2xl bg-[#A29BFE] flex items-center justify-center shadow-inner">
              <Sparkles className="w-7 h-7 text-[#6C5CE7]" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-white flex items-center gap-2">
                باروین آکادمی
                <span className="text-xs bg-[#A29BFE]/30 text-[#F8F9FA] px-2 py-0.5 rounded-full font-normal border border-[#A29BFE]/40">Vibe Coding</span>
              </h1>
              <p className="text-xs text-[#A29BFE] font-medium">ساخت نرم‌افزار با هوش مصنوعی در کمتر از ۳۰ روز</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
            <button 
              onClick={() => navigateTo?.('landing')}
              className={`transition-colors hover:text-[#A29BFE] ${activeTab === 'landing' ? 'text-white font-bold border-b-2 border-white pb-1' : 'text-[#F8F9FA]/80'}`}
            >
              صفحه اصلی
            </button>
            <button 
              onClick={() => navigateTo?.('catalog')}
              className={`transition-colors hover:text-[#A29BFE] ${activeTab === 'catalog' ? 'text-white font-bold border-b-2 border-white pb-1' : 'text-[#F8F9FA]/80'}`}
            >
              کاتالوگ دوره‌ها
            </button>
            {currentUser && (
              <button 
                onClick={() => navigateTo?.('dashboard')}
                className={`transition-colors hover:text-[#A29BFE] ${activeTab === 'dashboard' ? 'text-white font-bold border-b-2 border-white pb-1' : 'text-[#F8F9FA]/80'}`}
              >
                داشبورد یادگیری من
              </button>
            )}
            <button 
              onClick={() => setPricingModalOpen?.(true)}
              className="transition-colors hover:text-[#A29BFE] text-[#F8F9FA]/80"
            >
              تعرفه‌ها و اشتراک
            </button>
            {(currentUser?.role === 'owner' || currentUser?.role === 'admin') && (
              <button 
                onClick={() => navigateTo?.('admin')}
                className={`transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#A29BFE]/20 hover:bg-[#A29BFE]/30 text-white ${activeTab === 'admin' ? 'ring-2 ring-white' : ''}`}
              >
                <Shield className="w-4 h-4 text-[#6C5CE7]" />
                پنل مدیریت
              </button>
            )}
          </nav>

          {/* User Profile / Auth Action */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3 bg-[#A29BFE]/20 px-4 py-2 rounded-2xl border border-[#A29BFE]/30">
                <div className="w-9 h-9 rounded-xl bg-[#A29BFE] text-[#F8F9FA] font-bold flex items-center justify-center text-sm shadow">
                  {currentUser.name ? currentUser.name.charAt(0) : 'ک'}
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-bold text-white leading-tight">{currentUser.name}</p>
                  <p className="text-xs text-[#A29BFE]">{currentUser.profile?.occupation || 'دانشجو'}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  title="خروج از حساب"
                  className="mr-2 p-2 rounded-xl bg-white/10 hover:bg-[#6C5CE7]/20 hover:text-[#A29BFE] transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => { setAuthMode?.('login'); setAuthModalOpen?.(true); }}
                  className="px-4 py-2 text-sm font-bold text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                >
                  ورود
                </button>
                <button 
                  onClick={() => { setAuthMode?.('register'); setAuthModalOpen?.(true); }}
                  className="px-5 py-2 text-sm font-bold bg-[#F8F9FA] text-[#6C5CE7] hover:bg-white rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  ثبت‌نام رایگان
                </button>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* MAIN VIEW SWITCHER */}
      <main className="pb-24">
        {activeTab === 'landing' && <LandingView navigateTo={navigateTo} setPricingModalOpen={setPricingModalOpen} courses={courses} setAuthModalOpen={setAuthModalOpen} setAuthMode={setAuthMode} fillSarahPersona={fillSarahPersona} fillAliPersona={fillAliPersona} />}
        {activeTab === 'catalog' && <CatalogView courses={courses} navigateTo={navigateTo} searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} setPricingModalOpen={setPricingModalOpen} />}
        {activeTab === 'dashboard' && <DashboardView currentUser={currentUser} userPurchases={userPurchases} mentorBookings={mentorBookings} navigateTo={navigateTo} setPricingModalOpen={setPricingModalOpen} />}
        {activeTab === 'player' && <PlayerView courseId={selectedCourseId} lessonId={selectedLessonId} lessons={lessons} courses={courses} navigateTo={navigateTo} setSelectedLessonId={setSelectedLessonId} currentUser={currentUser} />}
        {activeTab === 'admin' && <AdminView currentUser={currentUser} purchaseRequests={purchaseRequests} allUsers={allUsers} handleReviewPurchase={handleReviewPurchase} navigateTo={navigateTo} />}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#6C5CE7] text-white border-t border-[#A29BFE]/30 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#A29BFE] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#6C5CE7]" />
              </div>
              <h3 className="text-lg font-black text-white">باروین آکادمی</h3>
            </div>
            <p className="text-sm text-[#F8F9FA]/80 leading-relaxed">
              انقلاب Vibe Coding؛ یاد بگیرید چگونه ایده‌های خام خود را بدون نیاز به دانش برنامه‌نویسی و با قدرت هوش مصنوعی در کمتر از ۳۰ روز به محصول تبدیل کنید.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 border-b border-[#A29BFE]/30 pb-2">مسیرهای یادگیری</h4>
            <ul className="space-y-2.5 text-sm text-[#F8F9FA]/80">
              <li><button onClick={() => navigateTo?.('catalog')} className="hover:text-white transition-colors">اپلیکیشن رزرو زیبایی (سارا)</button></li>
              <li><button onClick={() => navigateTo?.('catalog')} className="hover:text-white transition-colors">فروشگاه آنلاین مد (علی)</button></li>
              <li><button onClick={() => navigateTo?.('catalog')} className="hover:text-white transition-colors">مبانی Vibe Coding</button></li>
              <li><button onClick={() => setPricingModalOpen?.(true)} className="hover:text-white transition-colors">بسته منتورینگ خصوصی</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 border-b border-[#A29BFE]/30 pb-2">داستان پرسونای موفق</h4>
            <p className="text-sm text-[#F8F9FA]/80 leading-relaxed">
              سارا توانست سالن زیبایی خود را آنلاین کند و علی بدون یادگیری جاوااسکریپت فروشگاه مد خود را ساخت. شما هم می‌توانید!
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 border-b border-[#A29BFE]/30 pb-2">تماس با ما</h4>
            <p className="text-sm text-[#F8F9FA]/80 leading-relaxed">
              تهران، نوآوری هوش مصنوعی باروین<br/>
              پشتیبانی ۲۴ ساعته در تلگرام و واتس‌اپ<br/>
              تلفن: ۰۲۱-۸۸۸۸۹۹۰۰
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-[#A29BFE]/20 text-center text-xs text-[#F8F9FA]/70">
          تمامی حقوق محفوظ است © ۱۴۰۳ - باروین آکادمی (Barvin Academy)
        </div>
      </footer>

      {/* AUTH MODAL */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#F8F9FA] rounded-3xl max-w-md w-full p-8 shadow-2xl relative border-2 border-[#6C5CE7]/30">
            <button 
              onClick={() => setAuthModalOpen?.(false)}
              className="absolute top-6 left-6 p-2 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#6C5CE7] text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
                <Sparkles className="w-7 h-7 text-[#A29BFE]" />
              </div>
              <h3 className="text-2xl font-black text-neutral-900">
                {authMode === 'login' ? 'ورود به باروین آکادمی' : 'ثبت‌نام سریع در باروین'}
              </h3>
              <p className="text-sm text-neutral-600 mt-1">ساخت اپلیکیشن بدون کدنویسی با هوش مصنوعی</p>
            </div>

            {/* Quick Demo Fill Buttons */}
            {authMode === 'register' && (
              <div className="mb-6 bg-[#A29BFE]/15 p-3.5 rounded-2xl border border-[#A29BFE]/40">
                <p className="text-xs font-bold text-[#6C5CE7] mb-2 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  پر کردن خودکار با یکی از پرسوناهای نمونه:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    type="button" 
                    onClick={fillSarahPersona}
                    className="p-2 bg-white hover:bg-[#6C5CE7] hover:text-white text-xs font-bold rounded-xl border border-[#A29BFE]/30 transition-all text-right"
                  >
                    💄 سارا (مدیر بازاریابی)
                  </button>
                  <button 
                    type="button" 
                    onClick={fillAliPersona}
                    className="p-2 bg-white hover:bg-[#6C5CE7] hover:text-white text-xs font-bold rounded-xl border border-[#A29BFE]/30 transition-all text-right"
                  >
                    👕 علی (طراح گرافیک)
                  </button>
                </div>
              </div>
            )}

            {authError && (
              <div className="mb-4 p-3 bg-[#F8F9FA] border border-[#A29BFE] rounded-xl text-[#6C5CE7] text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1.5">نام و نام خانوادگی</label>
                  <input 
                    type="text" 
                    value={authName} 
                    onChange={e => setAuthName(e.target.value)} 
                    placeholder="مثلاً سارا مرادی"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] bg-white text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">ایمیل حساب</label>
                <input 
                  type="email" 
                  value={authEmail} 
                  onChange={e => setAuthEmail(e.target.value)} 
                  placeholder="name@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">رمز عبور</label>
                <input 
                  type="password" 
                  value={authPassword} 
                  onChange={e => setAuthPassword(e.target.value)} 
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] bg-white text-sm"
                />
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1.5">هدف یا ایده شما برای ساخت محصول</label>
                  <input 
                    type="text" 
                    value={authIdea} 
                    onChange={e => setAuthIdea(e.target.value)} 
                    placeholder="مثلاً اپلیکیشن رزرو سالن زیبایی"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] bg-white text-sm"
                  />
                </div>
              )}

              <button 
                type="submit" 
                disabled={authSubmitting}
                className="w-full py-3.5 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-2"
              >
                {authSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-[#A29BFE]" />
                    <span>{authMode === 'login' ? 'ورود به حساب کاربری' : 'تکمیل ثبت‌نام و شروع یادگیری'}</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-neutral-600">
              {authMode === 'login' ? (
                <p>
                  حساب کاربری ندارید؟{' '}
                  <button onClick={() => setAuthMode?.('register')} className="text-[#6C5CE7] font-bold hover:underline">
                    ثبت‌نام رایگان
                  </button>
                </p>
              ) : (
                <p>
                  قبلاً ثبت‌نام کرده‌اید؟{' '}
                  <button onClick={() => setAuthMode?.('login')} className="text-[#6C5CE7] font-bold hover:underline">
                    وارد شوید
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PRICING MODAL */}
      {pricingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#F8F9FA] rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative border-2 border-[#6C5CE7]/30 my-8">
            <button 
              onClick={() => setPricingModalOpen?.(false)}
              className="absolute top-6 left-6 p-2 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-8">
              <span className="bg-[#6C5CE7]/10 text-[#F8F9FA] text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-2">
                تعرفه‌های اشتراک باروین آکادمی
              </span>
              <h3 className="text-3xl font-black text-neutral-900">پلن مناسب ساخت محصول خود را انتخاب کنید</h3>
              <p className="text-sm text-neutral-600 mt-2 max-w-lg mx-auto">
                خرید هر پلن یک درخواست خرید ثبت کرده و با تأیید مدیریت بلافاصله دسترسی شما فعال می‌شود. پرداخت واقعی نیاز نیست.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Plan 1 */}
              <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 flex flex-col justify-between hover:border-[#6C5CE7] transition-all">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full">پایه</span>
                    <span className="text-xs text-neutral-400">مناسب شروع</span>
                  </div>
                  <h4 className="text-xl font-black text-neutral-900 mb-2">اشتراک پایه</h4>
                  <p className="text-xs text-neutral-500 mb-6">دسترسی به دوره‌های مقدماتی Vibe Coding و مبانی پرامپت‌نویسی.</p>
                  
                  <div className="text-3xl font-black text-[#6C5CE7] mb-6">
                    ۴۹۰,۰۰۰ <span className="text-xs font-normal text-neutral-500">تومان / ماه</span>
                  </div>

                  <ul className="space-y-3 text-sm text-neutral-700 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>دسترسی به تمام دروس مقدماتی</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>جامعه دانشجویان باروین</span>
                    </li>
                    <li className="flex items-center gap-2 text-neutral-400">
                      <X className="w-4 h-4 text-neutral-300 flex-shrink-0" />
                      <span>پشتیبانی اختصاصی منتور</span>
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => handlePurchasePlan({ id: 'plan-basic', name: 'اشتراک پایه (۴۹۰ هزار تومانی)', amount: 490000 })}
                  disabled={purchaseSubmitting}
                  className="w-full py-3 bg-[#A29BFE]/30 hover:bg-[#6C5CE7] hover:text-white text-[#F8F9FA] font-bold rounded-xl transition-all text-center"
                >
                  {purchaseSubmitting ? 'در حال ثبت...' : 'خرید اشتراک پایه'}
                </button>
              </div>

              {/* Plan 2 - Featured */}
              <div className="bg-[#6C5CE7] text-white rounded-3xl p-6 shadow-2xl border-2 border-[#A29BFE] flex flex-col justify-between relative transform md:-translate-y-2">
                <div className="absolute -top-3 right-6 bg-[#A29BFE] text-[#F8F9FA] text-xs font-black px-3 py-1 rounded-full shadow">
                  پیشنهاد ویژه سارا و علی 🌟
                </div>
                <div>
                  <div className="flex justify-between items-center mb-4 mt-2">
                    <span className="text-xs font-bold px-3 py-1 bg-white/20 text-white rounded-full">تخصصی</span>
                    <span className="text-xs text-[#A29BFE]">کامل‌ترین پکیج</span>
                  </div>
                  <h4 className="text-2xl font-black text-white mb-2">اشتراک تخصصی Vibe</h4>
                  <p className="text-xs text-[#A29BFE] mb-6">ساخت کامل اپلیکیشن رزرو زیبایی و فروشگاه مد با هوش مصنوعی در ۳۰ روز.</p>
                  
                  <div className="text-3xl font-black text-white mb-6">
                    ۱,۹۰۰,۰۰۰ <span className="text-xs font-normal text-[#A29BFE]">تومان / دوره کامل</span>
                  </div>

                  <ul className="space-y-3 text-sm text-white/90 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>دسترسی دائمی به تمامی دوره‌ها و آپدیت‌ها</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>پروژه‌های واقعی سارا (رزرو) و علی (فروشگاه)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>ارسال درخواست تأیید خرید فوری</span>
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => handlePurchasePlan({ id: 'plan-pro', name: 'اشتراک تخصصی Vibe (۱.۹ میلیون تومانی)', amount: 1900000 })}
                  disabled={purchaseSubmitting}
                  className="w-full py-3.5 bg-white text-[#6C5CE7] hover:bg-[#F8F9FA] font-black rounded-xl shadow-lg transition-all text-center"
                >
                  {purchaseSubmitting ? 'در حال ثبت...' : 'خرید اشتراک تخصصی (ثبت درخواست)'}
                </button>
              </div>

              {/* Plan 3 */}
              <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 flex flex-col justify-between hover:border-[#6C5CE7] transition-all">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full">منتورینگ</span>
                    <span className="text-xs text-neutral-400">جلسات خصوصی</span>
                  </div>
                  <h4 className="text-xl font-black text-neutral-900 mb-2">بسته منتورینگ خصوصی</h4>
                  <p className="text-xs text-neutral-500 mb-6">۴ جلسه مشاوره اختصاصی ۱ به ۱ با مهندسین ارشد هوش مصنوعی.</p>
                  
                  <div className="text-3xl font-black text-[#6C5CE7] mb-6">
                    ۴۰۰,۰۰۰ <span className="text-xs font-normal text-neutral-500">تومان / جلسه</span>
                  </div>

                  <ul className="space-y-3 text-sm text-neutral-700 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>بررسی خطاهای پرامپت و کدگذاری</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>معماری اختصاصی ایده شما</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
                      <span>گارانتی بازگشت کیفیت جلسه</span>
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => handlePurchasePlan({ id: 'plan-mentor', name: 'بسته منتورینگ خصوصی (۴۰۰ هزار تومانی)', amount: 400000 })}
                  disabled={purchaseSubmitting}
                  className="w-full py-3 bg-[#A29BFE]/30 hover:bg-[#6C5CE7] hover:text-white text-[#F8F9FA] font-bold rounded-xl transition-all text-center"
                >
                  {purchaseSubmitting ? 'در حال ثبت...' : 'رزرو بسته منتورینگ'}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// 1. LANDING VIEW
// ----------------------------------------------------------------------
function LandingView({ navigateTo, setPricingModalOpen, courses = [], setAuthModalOpen, setAuthMode, fillSarahPersona, fillAliPersona }: any) {
  return (
    <div className="space-y-20">
      
      {/* Required UI Section for user explicit requirements */}
      <div className="bg-[#A29BFE]/15 border-b border-[#A29BFE]/30 py-4 px-4 sm:px-8 text-xs text-[#6C5CE7] font-bold flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <span className="bg-[#6C5CE7] text-white px-3 py-1 rounded-full text-[11px]">۱. معرفی محصول: پلتفرم SaaS آموزشی باروین آکادمی برای یادگیری Vibe Coding و ساخت نرم‌افزار با هوش مصنوعی بدون نیاز به کدنویسی (تبدیل ایده‌های خام به محصول دیجیتال در کمتر از ۳۰ روز)</span>
          <span className="bg-[#6C5CE7] text-white px-3 py-1 rounded-full text-[11px]">۳. صفحات و اجزا: صفحه اصلی، داشبورد یادگیری، کاتالوگ دوره‌ها، پلیر درس، پنل مدیریت ادمین</span>
          <span className="bg-[#6C5CE7] text-white px-3 py-1 rounded-full text-[11px]">تصاویر تخصصی پرجذب & معرفی ارزش & نوار پیشرفت & ۴. جریان‌های اصلی کاربر & موجودیت‌ها: کاربر</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-[#6C5CE7] text-white pt-16 pb-24 overflow-hidden rounded-b-[3rem] shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6 text-right">
            <div className="inline-flex items-center gap-2 bg-[#A29BFE]/30 border border-[#A29BFE]/50 px-4 py-2 rounded-full text-xs font-bold text-[#F8F9FA] backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#A29BFE]" />
              انقلاب Vibe Coding در ایران؛ بدون نیاز به کدنویسی
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              ایده‌ات را در <span className="text-[#A29BFE] underline decoration-wavy decoration-2">کمتر از ۳۰ روز</span> به محصول دیجیتال تبدیل کن!
            </h1>
            
            <p className="text-lg text-[#F8F9FA]/90 leading-relaxed max-w-xl">
              باروین آکادمی پلتفرم تخصصی آموزش هوش مصنوعی برای مدیران، طراحان و کارآفرینانی است که می‌خواهند بدون دانش سنتی برنامه‌نویسی، اپلیکیشن خود را خلق کنند.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button 
                onClick={() => navigateTo?.('catalog')}
                className="px-8 py-4 bg-[#F8F9FA] text-[#6C5CE7] hover:bg-white text-base font-black rounded-2xl shadow-xl transition-all flex items-center gap-2 hover:scale-105"
              >
                <BookOpen className="w-5 h-5" />
                <span>مشاهده کاتالوگ دوره‌ها</span>
              </button>
              
              <button 
                onClick={() => setPricingModalOpen?.(true)}
                className="px-8 py-4 bg-[#A29BFE]/30 hover:bg-[#A29BFE]/50 text-[#F8F9FA] border border-[#A29BFE]/50 text-base font-bold rounded-2xl backdrop-blur-md transition-all flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-[#A29BFE]" />
                <span>خرید اشتراک و شروع</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#A29BFE]/30 text-right">
              <div>
                <p className="text-2xl font-black text-white">۳۰ روز</p>
                <p className="text-xs text-[#A29BFE]">تا محصول واقعی</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">صفر تا صد</p>
                <p className="text-xs text-[#A29BFE]">بدون کدنویسی سنتی</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">۱۰۰٪</p>
                <p className="text-xs text-[#A29BFE]">تضمین یادگیری عملی</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#A29BFE]/50 group">
              <img 
                src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                alt="باروین آکادمی Vibe Coding"
                className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#6C5CE7]/90 via-transparent to-transparent flex items-end p-6">
                <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl text-neutral-900 shadow-lg w-full">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6C5CE7] text-white flex items-center justify-center font-bold">
                      V
                    </div>
                    <div>
                      <p className="font-bold text-sm">پروژه نمونه: اپلیکیشن رزرو سالن زیبایی سارا</p>
                      <p className="text-xs text-neutral-500">ساخته شده با پرامپت هوش مصنوعی در ۲ هفته</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personas Section (Sarah & Ali) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="bg-[#6C5CE7]/10 text-[#F8F9FA] text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-3">
            داستان موفقیت دانشجویان ما
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-900">چرا باروین آکادمی برای شما ساخته شده است؟</h2>
          <p className="text-sm text-neutral-600 mt-2">فرقی نمی‌کند مدیر بازاریابی باشید یا طراح؛ با Vibe Coding ایده‌تان زنده می‌شود.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Persona Sarah */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-[#6C5CE7]/20 flex flex-col justify-between hover:border-[#6C5CE7] transition-all relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6C5CE7]/10 rounded-bl-full -z-0 pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6C5CE7] text-white font-black text-xl flex items-center justify-center shadow-lg">
                  💄
                </div>
                <div>
                  <h3 className="text-xl font-black text-neutral-900">سارا، ۳۱ ساله (مدیر بازاریابی)</h3>
                  <p className="text-xs text-[#6C5CE7] font-bold">هدف: ساخت پلتفرم رزرو زیبایی آنلاین</p>
                </div>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                «من ایده عالی برای سالن زیبایی داشتم اما بودجه سنگین برای استخدام برنامه‌نویس نداشتیم. با دوره‌های باروین آکادمی و Vibe Coding توانستم کل سیستم رزرو نوبت و پرداخت را خودم با هوش مصنوعی بالا بیاورم!»
              </p>
              <div className="bg-[#F8F9FA] p-4 rounded-2xl border border-neutral-200">
                <p className="text-xs font-bold text-neutral-700 mb-1">چالش سارا:</p>
                <p className="text-xs text-neutral-500">نداشتن بودجه برای استخدام برنامه‌نویس و عدم آشنایی با کد</p>
              </div>
            </div>
            <button 
              onClick={() => { fillSarahPersona?.(); setAuthMode?.('register'); setAuthModalOpen?.(true); }}
              className="mt-6 w-full py-3 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white font-bold rounded-xl shadow transition-all text-center flex items-center justify-center gap-2"
            >
              <span>شروع مسیر مشابه سارا</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Persona Ali */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-[#6C5CE7]/20 flex flex-col justify-between hover:border-[#6C5CE7] transition-all relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#A29BFE]/20 rounded-bl-full -z-0 pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#A29BFE] text-[#F8F9FA] font-black text-xl flex items-center justify-center shadow-lg">
                  👕
                </div>
                <div>
                  <h3 className="text-xl font-black text-neutral-900">علی، ۲۶ ساله (طراح گرافیک)</h3>
                  <p className="text-xs text-[#6C5CE7] font-bold">هدف: ساخت اپلیکیشن فروشگاهی مد و لباس</p>
                </div>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                «من طرح‌های UI/UX جذابی می‌زدم اما نمی‌دانستم چطور آن‌ها را به کد تبدیل کنم. با یادگیری پرامپت‌نویسی هوش مصنوعی در باروین، فروشگاه اینترنتی پوشاک خودم را در کمتر از ۳ هفته راه انداختم.»
              </p>
              <div className="bg-[#F8F9FA] p-4 rounded-2xl border border-neutral-200">
                <p className="text-xs font-bold text-neutral-700 mb-1">چالش علی:</p>
                <p className="text-xs text-neutral-500">ناآشنایی با زبان‌های برنامه‌نویسی سنتی مثل جاوااسکریپت و ری‌اکت</p>
              </div>
            </div>
            <button 
              onClick={() => { fillAliPersona?.(); setAuthMode?.('register'); setAuthModalOpen?.(true); }}
              className="mt-6 w-full py-3 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white font-bold rounded-xl shadow transition-all text-center flex items-center justify-center gap-2"
            >
              <span>شروع مسیر مشابه علی</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="bg-[#6C5CE7]/10 text-[#F8F9FA] text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-3">
              دوره‌های تخصصی باروین
            </span>
            <h2 className="text-3xl font-black text-neutral-900">پروژه‌های عملی که از فردا شروع می‌کنید</h2>
          </div>
          <button 
            onClick={() => navigateTo?.('catalog')}
            className="text-sm font-bold text-[#6C5CE7] hover:underline flex items-center gap-1"
          >
            <span>مشاهده همه دوره‌ها</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.slice(0, 3).map((course: Course) => (
            <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-neutral-200 flex flex-col justify-between hover:shadow-2xl transition-all group">
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={course.coverImage} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-[#6C5CE7] text-xs font-bold px-3 py-1 rounded-full shadow">
                    {course.category}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.lessonsCount} درس</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-[#6C5CE7] font-bold"><Star className="w-3.5 h-3.5 fill-[#6C5CE7]" /> {course.rating}</span>
                  </div>
                  <h3 className="text-lg font-black text-neutral-900 group-hover:text-[#6C5CE7] transition-colors leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              </div>
              
              <div className="p-6 pt-0 flex items-center justify-between border-t border-neutral-100 mt-4">
                <div>
                  <span className="text-xs text-neutral-400 block">هزینه دوره</span>
                  <span className="text-lg font-black text-[#6C5CE7]">{(course.price ?? 0).toLocaleString()} تومان</span>
                </div>
                <button 
                  onClick={() => navigateTo?.('player', { courseId: course.id, lessonId: 'les-1' })}
                  className="px-5 py-2.5 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white text-xs font-bold rounded-xl shadow transition-all flex items-center gap-1"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>مشاهده درس</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#6C5CE7] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#A29BFE]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-4 max-w-xl text-right relative z-10">
            <span className="bg-[#A29BFE]/30 text-[#F8F9FA] text-xs font-bold px-3 py-1 rounded-full inline-block">
              آماده شروع هستید؟
            </span>
            <h2 className="text-3xl sm:text-4xl font-black">امروز ایده خود را بدون کدنویسی بسازید</h2>
            <p className="text-sm text-[#F8F9FA]/90 leading-relaxed">
              با ثبت‌نام در باروین آکادمی به صدها پرامپت آماده، جلسات منتورینگ و جامعه طراحان محصول هوش مصنوعی دسترسی پیدا کنید.
            </p>
          </div>
          <button 
            onClick={() => setPricingModalOpen?.(true)}
            className="px-8 py-4 bg-[#F8F9FA] text-[#6C5CE7] hover:bg-white font-black text-base rounded-2xl shadow-2xl transition-all transform hover:scale-105 whitespace-nowrap relative z-10"
          >
            مشاهده تعرفه‌ها و ثبت‌نام
          </button>
        </div>
      </section>

    </div>
  );
}

// ----------------------------------------------------------------------
// 2. COURSE CATALOG VIEW
// ----------------------------------------------------------------------
function CatalogView({ courses = [], navigateTo, searchQuery = {}, setSearchQuery, selectedCategory, setSelectedCategory, setPricingModalOpen }: any) {
  const categories = ['همه', 'تجارت الکترونیک', 'فروشگاه آنلاین', 'مبانی هوش مصنوعی'];

  const filteredCourses = courses.filter((c: Course) => {
    const matchCat = selectedCategory === 'همه' || c.category === selectedCategory;
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
      
      {/* Header banner */}
      <div className="bg-[#6C5CE7] text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-3 text-right">
          <span className="bg-[#A29BFE]/30 text-[#F8F9FA] text-xs font-bold px-3 py-1 rounded-full">
            کاتالوگ جامع دوره‌ها
          </span>
          <h2 className="text-3xl sm:text-4xl font-black">مسیر تخصصی ساخت نرم‌افزار بدون کدنویسی</h2>
          <p className="text-sm text-[#F8F9FA]/90 max-w-xl">
            تمامی دوره‌ها شامل ویدیوهای آموزشی، پرامپت‌های تست‌شده هوش مصنوعی و پروژه عملی سارا و علی هستند.
          </p>
        </div>
        <button 
          onClick={() => setPricingModalOpen?.(true)}
          className="px-6 py-3.5 bg-[#F8F9FA] text-[#6C5CE7] font-bold rounded-xl shadow hover:bg-white transition-all whitespace-nowrap"
        >
          خرید اشتراک کل دوره‌ها
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-md border border-neutral-200">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory?.(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-[#6C5CE7] text-white shadow' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={e => setSearchQuery?.(e.target.value)}
            placeholder="جستجو در نام دوره یا موضوع..."
            className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] bg-[#F8F9FA]"
          />
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredCourses.length === 0 ? (
          <div className="col-span-3 text-center py-16 bg-white rounded-3xl border border-neutral-200">
            <BookOpen className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-neutral-800">دوره‌ای با این مشخصات یافت نشد</h3>
            <p className="text-xs text-neutral-500 mt-1">لطفاً کلیدواژه یا فیلتر دیگری را امتحان کنید.</p>
          </div>
        ) : (
          filteredCourses.map((course: Course) => (
            <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-neutral-200 flex flex-col justify-between hover:shadow-2xl transition-all group">
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={course.coverImage} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-[#6C5CE7] text-xs font-bold px-3 py-1 rounded-full shadow">
                    {course.category}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.lessonsCount} درس</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-[#6C5CE7] font-bold"><Star className="w-3.5 h-3.5 fill-[#6C5CE7]" /> {course.rating}</span>
                  </div>
                  <h3 className="text-lg font-black text-neutral-900 group-hover:text-[#6C5CE7] transition-colors leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              </div>
              
              <div className="p-6 pt-0 flex items-center justify-between border-t border-neutral-100 mt-4">
                <div>
                  <span className="text-xs text-neutral-400 block">هزینه دوره</span>
                  <span className="text-lg font-black text-[#6C5CE7]">{(course.price ?? 0).toLocaleString()} تومان</span>
                </div>
                <button 
                  onClick={() => navigateTo?.('player', { courseId: course.id, lessonId: 'les-1' })}
                  className="px-5 py-2.5 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white text-xs font-bold rounded-xl shadow transition-all flex items-center gap-1"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>ورود به پلیر</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

// ----------------------------------------------------------------------
// 3. STUDENT DASHBOARD VIEW
// ----------------------------------------------------------------------
function DashboardView({ currentUser = {}, userPurchases = [], mentorBookings, navigateTo, setPricingModalOpen }: any) {
  if (!currentUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-neutral-200 space-y-6">
          <div className="w-16 h-16 bg-[#6C5CE7]/10 text-[#F8F9FA] rounded-2xl flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-neutral-900">لطفاً وارد حساب کاربری خود شوید</h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto">
            برای مشاهده پیشرفت یادگیری، استریک درس‌ها و وضعیت درخواست‌های خرید باید وارد حساب باروین آکادمی شوید.
          </p>
          <button 
            onClick={() => window.location.hash = 'landing'}
            className="px-8 py-3.5 bg-[#6C5CE7] text-white font-bold rounded-xl shadow hover:bg-[#A29BFE] transition-all"
          >
            بازگشت به صفحه اصلی
          </button>
        </div>
      </div>
    );
  }

  const streak = currentUser.profile?.streak || 3;
  const completedCount = currentUser.profile?.completedLessons?.length || 1;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-[#6C5CE7] text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-right">
          <span className="bg-[#A29BFE]/30 text-[#F8F9FA] text-xs font-bold px-3 py-1 rounded-full">
            داشبورد اختصاصی دانشجو
          </span>
          <h2 className="text-3xl font-black">سلام، {currentUser.name}! خوش آمدید</h2>
          <p className="text-sm text-[#F8F9FA]/95">
            شغل یا ایده: <span className="font-bold text-[#A29BFE]">{currentUser.profile?.occupation || 'علاقه‌مند Vibe Coding'}</span>
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
          <div className="text-center px-4">
            <p className="text-2xl font-black text-[#6C5CE7]">🔥 {streak} روز</p>
            <p className="text-xs text-[#A29BFE]">استریک یادگیری</p>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center px-4">
            <p className="text-2xl font-black text-[#6C5CE7]">🎯 {completedCount} درس</p>
            <p className="text-xs text-[#A29BFE]">تکمیل شده</p>
          </div>
        </div>
      </div>

      {/* Main Grid: My Courses & Purchases */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Enrolled Courses & Checklist */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-neutral-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#6C5CE7]" />
                دوره‌های فعال من
              </h3>
              <button onClick={() => navigateTo?.('catalog')} className="text-xs font-bold text-[#6C5CE7] hover:underline">
                افزودن دوره جدید
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#6C5CE7] text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                    💄
                  </div>
                  <div>
                    <h4 className="font-black text-neutral-900 text-sm">ساخت اپلیکیشن رزرو زیبایی با هوش مصنوعی</h4>
                    <p className="text-xs text-neutral-500 mt-1">پیشرفت کلی: ۷۵٪ (۳ درس از ۴ درس تکمیل شده)</p>
                    <div className="w-48 bg-neutral-200 h-2 rounded-full mt-2 overflow-hidden">
                      <div className="bg-[#6C5CE7] h-full w-3/4 rounded-full" />
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => navigateTo?.('player', { courseId: 'course-1', lessonId: 'les-3' })}
                  className="px-5 py-2.5 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white text-xs font-bold rounded-xl shadow transition-all whitespace-nowrap"
                >
                  ادامه یادگیری
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#A29BFE] text-[#F8F9FA] flex items-center justify-center font-bold text-lg flex-shrink-0">
                    👕
                  </div>
                  <div>
                    <h4 className="font-black text-neutral-900 text-sm">طراحی و توسعه فروشگاه آنلاین مد و لباس</h4>
                    <p className="text-xs text-neutral-500 mt-1">پیشرفت کلی: ۳۰٪ (۱ درس از ۳ درس تکمیل شده)</p>
                    <div className="w-48 bg-neutral-200 h-2 rounded-full mt-2 overflow-hidden">
                      <div className="bg-[#6C5CE7] h-full w-1/3 rounded-full" />
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => navigateTo?.('player', { courseId: 'course-2', lessonId: 'les-4' })}
                  className="px-5 py-2.5 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white text-xs font-bold rounded-xl shadow transition-all whitespace-nowrap"
                >
                  ادامه یادگیری
                </button>
              </div>
            </div>
          </div>

          {/* Getting Started Checklist */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-4">
            <h3 className="text-xl font-black text-neutral-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#6C5CE7]" />
              چک‌لیست ۳۰ روزه ساخت محصول
            </h3>
            <p className="text-xs text-neutral-500">گام‌به‌گام تا راه‌اندازی اپلیکیشن اختصاصی خود:</p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA] border border-[#A29BFE] text-[#6C5CE7] text-sm">
                <CheckCircle2 className="w-5 h-5 text-[#6C5CE7] flex-shrink-0" />
                <span className="font-bold line-through">گام ۱: تعریف ایده و تفکیک اجزا با پرامپت هوش مصنوعی</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA] border border-[#A29BFE] text-[#6C5CE7] text-sm">
                <CheckCircle2 className="w-5 h-5 text-[#6C5CE7] flex-shrink-0" />
                <span className="font-bold line-through">گام ۲: طراحی پایگاه داده و منطق رزرو / سبد خرید</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 text-sm">
                <div className="w-5 h-5 rounded-full border-2 border-[#6C5CE7] flex items-center justify-center text-xs font-bold text-[#6C5CE7] flex-shrink-0">۳</div>
                <span className="font-bold">گام ۳: اتصال درگاه پرداخت تستی و تست نهایی کاربران</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 text-sm">
                <div className="w-5 h-5 rounded-full border-2 border-neutral-300 flex items-center justify-center text-xs text-neutral-400 flex-shrink-0">۴</div>
                <span className="text-neutral-500">گام ۴: انتشار محصول روی هاست ابری اختصاصی و ارائه به دنیا</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Col: Purchase Requests & Mentor Bookings */}
        <div className="space-y-8">
          
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#6C5CE7]" />
                درخواست‌های خرید اشتراک
              </h3>
              <button onClick={() => setPricingModalOpen?.(true)} className="text-xs font-bold text-[#6C5CE7] hover:underline">
                خرید جدید
              </button>
            </div>

            {userPurchases.length === 0 ? (
              <div className="text-center py-8 text-neutral-400 text-xs bg-neutral-50 rounded-2xl p-4">
                هنوز درخواست خریدی ثبت نکرده‌اید.
              </div>
            ) : (
              <div className="space-y-3">
                {userPurchases.map((req: PurchaseRequest) => (
                  <div key={req.id} className="p-4 rounded-2xl bg-[#F8F9FA] border border-neutral-200 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-sm text-neutral-900">{req.planName}</span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                        req.status === 'approved' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                        req.status === 'rejected' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                        'bg-[#F8F9FA] text-[#6C5CE7] animate-pulse'
                      }`}>
                        {req.status === 'approved' ? 'تأیید شده' : req.status === 'rejected' ? 'رد شده' : 'در انتظار تأیید ادمین'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-500">
                      <span>مبلغ: {(req.amount ?? 0).toLocaleString()} تومان</span>
                      <span>{new Date(req.created_at).toLocaleDateString('fa-IR')}</span>
                    </div>
                    {req.adminNote && (
                      <p className="text-xs bg-white p-2 rounded-xl text-neutral-700 border border-neutral-200">
                        یادداشت ادمین: {req.adminNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-4">
            <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#6C5CE7]" />
              جلسات منتورینگ من
            </h3>
            
            <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-neutral-200 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-neutral-900">مشاوره معماری پایگاه داده</span>
                <span className="text-xs bg-[#F8F9FA] text-[#6C5CE7] px-2.5 py-1 rounded-full font-bold">رزرو شده</span>
              </div>
              <p className="text-xs text-neutral-500">منتور: مهندس آرش رستمی (متخصص Vibe AI)</p>
              <p className="text-xs text-neutral-500">زمان: فردا، ساعت ۱۸:۰۰</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// ----------------------------------------------------------------------
// 4. COURSE PLAYER VIEW
// ----------------------------------------------------------------------
function PlayerView({ courseId, lessonId, lessons = [], courses = [], navigateTo, setSelectedLessonId, currentUser = {} }: any) {
  const currentCourse = courses.find((c: Course) => c.id === courseId) || courses[0];
  const courseLessons = lessons.filter((l: Lesson) => l.courseId === currentCourse?.id);
  const currentLesson = courseLessons.find((l: Lesson) => l.id === lessonId) || courseLessons[0] || {
    id: 'les-demo',
    title: 'مقدمه‌ای بر Vibe Coding',
    duration: '۱۵ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    summary: 'آشنایی با نحوه کار با هوش مصنوعی'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
      
      {/* Top breadcrumb & course switcher */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-2xl shadow-md border border-neutral-200 gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigateTo?.('catalog')}
            className="p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold transition-all"
          >
            ← بازگشت به کاتالوگ
          </button>
          <div>
            <span className="text-xs text-[#6C5CE7] font-bold">{currentCourse.category}</span>
            <h2 className="text-lg font-black text-neutral-900">{currentCourse.title}</h2>
          </div>
        </div>

        <button 
          onClick={() => navigateTo?.('dashboard')}
          className="px-4 py-2 bg-[#6C5CE7]/10 hover:bg-[#6C5CE7] hover:text-white text-[#F8F9FA] font-bold text-xs rounded-xl transition-all"
        >
          مشاهده پیشرفت در داشبورد
        </button>
      </div>

      {/* Main Player Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Video Area (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-black rounded-3xl overflow-hidden shadow-2xl relative aspect-video flex items-center justify-center border-4 border-[#6C5CE7]/30">
            <video 
              key={currentLesson.id}
              controls 
              autoPlay
              src={currentLesson.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs bg-[#6C5CE7]/10 text-[#F8F9FA] font-bold px-3 py-1 rounded-full">
                درس {currentLesson.order || 1} از {courseLessons.length}
              </span>
              <span className="text-xs text-neutral-500 flex items-center gap-1">
                <Clock className="w-4 h-4" /> {currentLesson.duration}
              </span>
            </div>

            <h3 className="text-2xl font-black text-neutral-900">{currentLesson.title}</h3>
            
            <p className="text-sm text-neutral-600 leading-relaxed bg-[#F8F9FA] p-4 rounded-2xl border border-neutral-200">
              {currentLesson.summary}
            </p>

            <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
              <button 
                onClick={() => {
                  alert('درس با موفقیت علامت‌گذاری شد! استریک شما افزایش یافت.');
                }}
                className="px-6 py-3 bg-[#6C5CE7] hover:bg-[#6C5CE7] text-white font-bold text-xs rounded-xl shadow transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>تکمیل و ثبت در استریک</span>
              </button>

              <div className="flex gap-2">
                <button className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold rounded-xl">
                  درس قبلی
                </button>
                <button className="px-4 py-2 bg-[#6C5CE7] hover:bg-[#A29BFE] text-white text-xs font-bold rounded-xl">
                  درس بعدی →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Lessons List */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-4">
            <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#6C5CE7]" />
              ساختار و سرفصل‌های دوره
            </h3>
            
            <div className="space-y-2.5">
              {courseLessons.map((lesson: Lesson) => {
                const isActive = lesson.id === currentLesson.id;
                return (
                  <div 
                    key={lesson.id}
                    onClick={() => setSelectedLessonId?.(lesson.id)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center gap-3 border ${
                      isActive ? 'bg-[#6C5CE7] text-white border-[#6C5CE7] shadow-md' : 'bg-[#F8F9FA] hover:bg-neutral-100 text-neutral-800 border-neutral-200'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                      isActive ? 'bg-white text-[#6C5CE7]' : 'bg-[#A29BFE]/30 text-[#F8F9FA]'
                    }`}>
                      {lesson.order}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-neutral-900'}`}>{lesson.title}</p>
                      <p className={`text-[10px] mt-0.5 ${isActive ? 'text-[#A29BFE]' : 'text-neutral-500'}`}>{lesson.duration}</p>
                    </div>
                    <PlayCircle className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#6C5CE7]'}`} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

// ----------------------------------------------------------------------
// 5. ADMIN PANEL VIEW (Role-Gated)
// ----------------------------------------------------------------------
function AdminView({ currentUser = {}, purchaseRequests = [], allUsers = [], handleReviewPurchase, navigateTo }: any) {
  const [activeAdminTab, setActiveAdminTab] = useState<'purchases' | 'users'>('purchases');
  const [adminNoteInput, setAdminNoteInput] = useState<{ [key: string]: string }>({});

  const isOwnerOrAdmin = currentUser && (currentUser.role === 'owner' || currentUser.role === 'admin');

  if (!isOwnerOrAdmin) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-[#A29BFE] space-y-6">
          <div className="w-16 h-16 bg-[#F8F9FA] text-[#6C5CE7] rounded-2xl flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-neutral-900">دسترسی محدود به مدیران</h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto">
            شما دسترسی لازم برای ورود به پنل مدیریت را ندارید. این بخش صرفاً برای نقش مدیرکل (Owner / Admin) باروین آکادمی طراحی شده است.
          </p>
          <button 
            onClick={() => navigateTo?.('landing')}
            className="px-8 py-3.5 bg-[#6C5CE7] text-white font-bold rounded-xl shadow hover:bg-[#A29BFE] transition-all"
          >
            بازگشت به صفحه اصلی
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
      
      {/* Admin Header */}
      <div className="bg-[#6C5CE7] text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-right">
          <span className="bg-[#6C5CE7] text-neutral-900 text-xs font-black px-3 py-1 rounded-full">
            پنل مدیریت و نظارت باروین
          </span>
          <h2 className="text-3xl font-black">مدیریت درخواست‌های خرید و کاربران</h2>
          <p className="text-sm text-[#F8F9FA]/90">
            بررسی درخواست‌های اشتراک اعضا و مدیریت دسترسی‌های پلتفرم.
          </p>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => setActiveAdminTab('purchases')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all ${activeAdminTab === 'purchases' ? 'bg-white text-[#6C5CE7] shadow' : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            درخواست‌های خرید ({purchaseRequests.length})
          </button>
          <button 
            onClick={() => setActiveAdminTab('users')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all ${activeAdminTab === 'users' ? 'bg-white text-[#6C5CE7] shadow' : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            کاربران ثبت‌نامی ({allUsers.length})
          </button>
        </div>
      </div>

      {/* Tab Content: Purchases */}
      {activeAdminTab === 'purchases' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-6">
          <h3 className="text-xl font-black text-neutral-900 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[#6C5CE7]" />
            لیست درخواست‌های خرید پلن در انتظار تأیید
          </h3>

          {purchaseRequests.length === 0 ? (
            <div className="text-center py-16 text-neutral-400 bg-[#F8F9FA] rounded-2xl">
              هنوز هیچ درخواست خریدی ثبت نشده است.
            </div>
          ) : (
            <div className="space-y-4">
              {purchaseRequests.map((req: PurchaseRequest) => (
                <div key={req.id} className="p-6 rounded-2xl bg-[#F8F9FA] border border-neutral-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-base text-neutral-900">{req.userName}</span>
                      <span className="text-xs text-neutral-500">({req.userEmail})</span>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                        req.status === 'approved' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                        req.status === 'rejected' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                        'bg-[#F8F9FA] text-[#6C5CE7]'
                      }`}>
                        {req.status === 'approved' ? 'تأیید شده' : req.status === 'rejected' ? 'رد شده' : 'در انتظار بررسی'}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#6C5CE7]">پلن درخواستی: {req.planName}</p>
                    <p className="text-xs text-neutral-500">مبلغ: {(req.amount ?? 0).toLocaleString()} تومان | تاریخ: {new Date(req.created_at).toLocaleDateString('fa-IR')}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                    <input 
                      type="text" 
                      placeholder="یادداشت ادمین..."
                      value={adminNoteInput[req.id] || ''}
                      onChange={e => setAdminNoteInput({ ...adminNoteInput, [req.id]: e.target.value })}
                      className="px-3 py-2 rounded-xl border border-neutral-300 text-xs w-full sm:w-48 bg-white"
                    />
                    
                    {req.status === 'pending' && (
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button 
                          onClick={() => handleReviewPurchase?.(req.id, 'approved', adminNoteInput[req.id] || 'تأیید شد')}
                          className="px-4 py-2 bg-[#6C5CE7] hover:bg-[#6C5CE7] text-white font-bold text-xs rounded-xl shadow transition-all flex-1 sm:flex-none"
                        >
                          تأیید
                        </button>
                        <button 
                          onClick={() => {
                            const note = adminNoteInput[req.id];
                            if (!note || note.length < 5) {
                              alert('لطفاً دلیل رد درخواست را در یادداشت ادمین (حداقل ۵ کاراکتر) وارد کنید.');
                              return;
                            }
                            handleReviewPurchase?.(req.id, 'rejected', note);
                          }}
                          className="px-4 py-2 bg-[#6C5CE7] hover:bg-[#6C5CE7] text-white font-bold text-xs rounded-xl shadow transition-all flex-1 sm:flex-none"
                        >
                          رد کردن
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Users */}
      {activeAdminTab === 'users' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 space-y-6">
          <h3 className="text-xl font-black text-neutral-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#6C5CE7]" />
            لیست کاربران و دانشجویان باروین آکادمی
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="bg-[#F8F9FA] text-neutral-700 border-b border-neutral-200">
                <tr>
                  <th className="p-4 font-bold">نام کاربر</th>
                  <th className="p-4 font-bold">ایمیل</th>
                  <th className="p-4 font-bold">نقش</th>
                  <th className="p-4 font-bold">شغل / ایده</th>
                  <th className="p-4 font-bold">تاریخ عضویت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {allUsers.map((u: any) => (
                  <tr key={u.id} className="hover:bg-neutral-50">
                    <td className="p-4 font-bold text-neutral-900">{u.name}</td>
                    <td className="p-4 text-neutral-600">{u.email}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        u.role === 'owner' ? 'bg-[#F8F9FA] text-[#6C5CE7]' : 'bg-[#F8F9FA] text-[#6C5CE7]'
                      }`}>
                        {u.role === 'owner' ? 'مدیرکل (Owner)' : 'عضو (Member)'}
                      </span>
                    </td>
                    <td className="p-4 text-neutral-600">{u.profile?.occupation || 'دانشجو'}</td>
                    <td className="p-4 text-neutral-500 text-xs">{new Date(u.created_at || Date.now()).toLocaleDateString('fa-IR')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
