import { useState } from 'react';
import { X, Mail, Lock, User, Briefcase, Lightbulb, Sparkles } from 'lucide-react';
import { auth } from '../lib/db';

interface AuthModalProps {
  mode: 'login' | 'register';
  onClose: () => void;
  onSuccess: () => void;
  switchToRegister: () => void;
  switchToLogin: () => void;
}

export function AuthModal({ mode, onClose, onSuccess, switchToRegister, switchToLogin }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [occupation, setOccupation] = useState('');
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        if (!email || !password) {
          throw new Error('لطفاً ایمیل و رمز عبور را وارد کنید.');
        }
        await auth.login({ email, password });
      } else {
        if (!name || !email || !password) {
          throw new Error('لطفاً فیلدهای ضروری (نام، ایمیل و رمز عبور) را پر کنید.');
        }
        await auth.register({
          name,
          email,
          password,
          profile: {
            occupation: occupation || 'برنامه‌نویس / علاقمند به هوش مصنوعی',
            idea: idea || 'ساخت محصول با هوش مصنوعی',
            streak: 1,
            completedLessons: [],
            enrolledCourses: [],
          },
        });
      }
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || 'خطا در عملیات ورود/ثبت‌نام');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" dir="rtl">
      <div 
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-neutral-100 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
            aria-label="بستن"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          <div className="flex items-center gap-2 bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>باروین آکادمی</span>
          </div>
          
          <h2 className="text-2xl font-black">
            {isLogin ? 'ورود به حساب کاربری' : 'ثبت‌نام در باروین آکادمی'}
          </h2>
          <p className="text-xs text-white/80 mt-1">
            {isLogin ? 'برای ادامه یادگیری Vibe Coding وارد شوید' : 'پلتفرم آموزش ساخت نرم‌افزار با هوش مصنوعی'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3.5 rounded-2xl font-medium">
              {error}
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">نام و نام خانوادگی</label>
              <div className="relative">
                <User className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  required
                  placeholder="مثال: سارا احمدی"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pr-10 pl-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1.5">پست الکترونیک (ایمیل)</label>
            <div className="relative">
              <Mail className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pr-10 pl-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1.5">رمز عبور</label>
            <div className="relative">
              <Lock className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pr-10 pl-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
              />
            </div>
          </div>

          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">شغل فعلی شما</label>
                <div className="relative">
                  <Briefcase className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="مثال: طراح، توسعه‌دهنده، مدیر مارکتینگ"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    className="w-full pr-10 pl-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">ایده یا هدف ساخت نرم‌افزار شما</label>
                <div className="relative">
                  <Lightbulb className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="مثال: ساخت اپلیکیشن رزرو کلینیک زیبایی"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    className="w-full pr-10 pl-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-black text-sm rounded-2xl shadow-lg shadow-[#6C5CE7]/30 transition disabled:opacity-50 mt-2"
          >
            {loading ? 'لطفاً صبر کنید...' : isLogin ? 'ورود به حساب' : 'تکمیل ثبت‌نام و شروع یادگیری'}
          </button>

          <div className="text-center pt-2">
            {isLogin ? (
              <p className="text-xs text-neutral-500">
                حساب کاربری ندارید؟{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(false);
                    switchToRegister?.();
                  }}
                  className="text-[#6C5CE7] font-bold hover:underline"
                >
                  ثبت‌نام کنید
                </button>
              </p>
            ) : (
              <p className="text-xs text-neutral-500">
                قبلاً ثبت‌نام کرده‌اید؟{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(true);
                    switchToLogin?.();
                  }}
                  className="text-[#6C5CE7] font-bold hover:underline"
                >
                  وارد شوید
                </button>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
