import { useState } from 'react';
import { X, Sparkles, Mail, Lock, User, Briefcase, Lightbulb, AlertCircle } from 'lucide-react';
import { auth } from '../lib/db';

interface AuthModalProps {
  mode: 'login' | 'register';
  onClose: () => void;
  onSuccess: () => void;
  switchToRegister: () => void;
  switchToLogin: () => void;
}

export function AuthModal({ mode, onClose, onSuccess, switchToRegister, switchToLogin }: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [occupation, setOccupation] = useState('');
  const [idea, setIdea] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await auth.login({ email, password });
      } else {
        if (!name.trim() || !email.trim() || !password.trim()) {
          throw new Error('لطفاً فیلدهای ضروری (نام، ایمیل، رمز عبور) را تکمیل کنید.');
        }
        await auth.register({
          name,
          email,
          password,
          profile: {
            occupation: occupation || 'کاربر جدید',
            idea: idea || 'ساخت محصول دیجیتال با هوش مصنوعی',
            learningGoal: 'یادگیری Vibe Coding'
          }
        });
      }
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err.message || 'خطا در عملیات. لطفاً مجدد تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" role="dialog" aria-modal="true">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      
      <div className="relative w-full max-w-lg bg-[#F8F9FA] rounded-3xl shadow-2xl overflow-hidden border border-[#A29BFE]/30 z-10">
        {/* Header banner */}
        <div className="bg-[#6C5CE7] text-white p-6 sm:p-8 relative">
          <button 
            onClick={onClose}
            className="absolute top-5 start-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white text-[#6C5CE7] flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              {mode === 'login' ? 'ورود به باروین آکادمی' : 'ثبت‌نام در باروین آکادمی'}
            </h3>
          </div>
          <p className="text-[#A29BFE] text-sm">
            {mode === 'login' 
              ? 'دسترسی سریع به دوره‌های Vibe Coding و داشبورد پیشرفت شخصی' 
              : 'ایده خام خود را بدون نیاز به برنامه‌نویسی در کمتر از ۳۰ روز به محصول تبدیل کنید'}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div className="p-3.5 rounded-xl bg-[#F8F9FA] border border-[#A29BFE] text-[#6C5CE7] text-sm flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-sm font-bold text-neutral-800 mb-1.5" htmlFor="name">
                نام و نام خانوادگی <span className="text-[#6C5CE7]">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-neutral-400">
                  <User className="w-4 h-4" />
                </span>
                <input 
                  id="name"
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: سارا (مدیر بازاریابی)"
                  className="w-full ps-11 pe-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-[#6C5CE7] focus:outline-none text-neutral-800 text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-neutral-800 mb-1.5" htmlFor="email">
              ایمیل <span className="text-[#6C5CE7]">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-neutral-400">
                <Mail className="w-4 h-4" />
              </span>
              <input 
                id="email"
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full ps-11 pe-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-[#6C5CE7] focus:outline-none text-neutral-800 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-neutral-800 mb-1.5" htmlFor="password">
              رمز عبور <span className="text-[#6C5CE7]">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-neutral-400">
                <Lock className="w-4 h-4" />
              </span>
              <input 
                id="password"
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۶ کاراکتر"
                className="w-full ps-11 pe-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-[#6C5CE7] focus:outline-none text-neutral-800 text-sm"
              />
            </div>
          </div>

          {mode === 'register' && (
            <>
              <div>
                <label className="block text-sm font-bold text-neutral-800 mb-1.5" htmlFor="occupation">
                  شغل یا تخصص فعلی
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-neutral-400">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <input 
                    id="occupation"
                    type="text" 
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder="مثال: مدیر بازاریابی، طراح گرافیک"
                    className="w-full ps-11 pe-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-[#6C5CE7] focus:outline-none text-neutral-800 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-neutral-800 mb-1.5" htmlFor="idea">
                  ایده یا محصولی که می‌خواهید بسازید
                </label>
                <div className="relative">
                  <span className="absolute top-3.5 start-3.5 pointer-events-none text-neutral-400">
                    <Lightbulb className="w-4 h-4" />
                  </span>
                  <textarea 
                    id="idea"
                    rows={2}
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="مثال: پلتفرم رزرو خدمات زیبایی یا اپلیکیشن فروشگاهی"
                    className="w-full ps-11 pe-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-[#6C5CE7] focus:outline-none text-neutral-800 text-sm"
                  />
                </div>
              </div>
            </>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl font-extrabold bg-[#6C5CE7] text-white hover:bg-[#6C5CE7] transition shadow-lg shadow-[#6C5CE7]/30 flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>{mode === 'login' ? 'ورود به حساب کاربری' : 'تکمیل ثبت‌نام و شروع یادگیری'}</span>
              </>
            )}
          </button>

          <div className="text-center pt-3 border-t border-neutral-200">
            {mode === 'login' ? (
              <p className="text-sm text-neutral-600">
                حساب کاربری ندارید؟{' '}
                <button 
                  type="button" 
                  onClick={switchToRegister} 
                  className="text-[#6C5CE7] font-bold hover:underline"
                >
                  ثبت‌نام کنید
                </button>
              </p>
            ) : (
              <p className="text-sm text-neutral-600">
                قبلاً ثبت‌نام کرده‌اید؟{' '}
                <button 
                  type="button" 
                  onClick={switchToLogin} 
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
