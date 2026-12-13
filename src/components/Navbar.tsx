import { useState, useEffect } from 'react';
import { Sparkles, BookOpen, User, LogOut, ShieldCheck, ShoppingCart, CheckCircle, Clock } from 'lucide-react';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
  user: any;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onLogout: () => void;
}

export function Navbar({ currentRoute, navigate, user = {}, onOpenLogin, onOpenRegister, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#6C5CE7] text-white shadow-md border-b border-[#A29BFE]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate?.('landing')}>
          <div className="w-12 h-12 rounded-xl bg-white text-[#6C5CE7] flex items-center justify-center shadow-lg font-black text-xl">
            ب
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight block">باروین آکادمی</span>
            <span className="text-xs text-[#A29BFE] font-medium block">آموزش Vibe Coding و ساخت با AI</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <button 
            onClick={() => navigate?.('landing')} 
            className={`transition hover:text-[#A29BFE] ${currentRoute === 'landing' ? 'text-[#A29BFE] font-bold underline underline-offset-8' : 'text-white'}`}
          >
            صفحه اصلی
          </button>
          <button 
            onClick={() => navigate?.('catalog')} 
            className={`transition hover:text-[#A29BFE] ${currentRoute === 'catalog' ? 'text-[#A29BFE] font-bold underline underline-offset-8' : 'text-white'}`}
          >
            کاتالوگ دوره‌ها
          </button>
          {user && (
            <button 
              onClick={() => navigate?.('dashboard')} 
              className={`transition hover:text-[#A29BFE] ${currentRoute === 'dashboard' ? 'text-[#A29BFE] font-bold underline underline-offset-8' : 'text-white'}`}
            >
              داشبورد یادگیری
            </button>
          )}
          {user && (user.role === 'owner' || user.role === 'admin') && (
            <button 
              onClick={() => navigate?.('admin')} 
              className={`transition hover:text-[#A29BFE] flex items-center gap-1.5 ${currentRoute === 'admin' ? 'text-[#A29BFE] font-bold underline underline-offset-8' : 'text-white'}`}
            >
              <ShieldCheck className="w-4 h-4" />
              پنل مدیریت ادمین
            </button>
          )}
        </nav>

        {/* Action / User Auth state */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 bg-[#A29BFE]/25 px-4 py-2 rounded-xl border border-[#A29BFE]/40">
              <div className="w-9 h-9 rounded-full bg-white text-[#6C5CE7] font-bold flex items-center justify-center">
                {user.name ? user.name.charAt(0) : 'ک'}
              </div>
              <div className="text-start">
                <span className="text-sm font-bold block">{user.name}</span>
                <span className="text-xs text-[#A29BFE] block">{user.role === 'owner' ? 'مدیر ارشد' : 'دانش‌پژوه'}</span>
              </div>
              <button 
                onClick={onLogout}
                className="ms-3 p-2 hover:bg-white/10 rounded-lg text-[#F8F9FA] transition"
                title="خروج از حساب"
                aria-label="خروج"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button 
                onClick={onOpenLogin}
                className="px-5 py-2.5 rounded-xl font-bold bg-[#A29BFE]/20 hover:bg-[#A29BFE]/35 text-[#F8F9FA] transition border border-[#A29BFE]/40"
              >
                ورود
              </button>
              <button 
                onClick={onOpenRegister}
                className="px-5 py-2.5 rounded-xl font-bold bg-[#F8F9FA] text-[#6C5CE7] hover:bg-white shadow-md transition flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                ثبت‌نام رایگان
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-[#A29BFE]/20 text-[#F8F9FA]"
            aria-label="منوی موبایل"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#6C5CE7] border-t border-[#A29BFE]/30 px-4 pt-4 pb-6 space-y-3">
          <button 
            onClick={() => { navigate?.('landing'); setMobileMenuOpen(false); }} 
            className="block w-full text-start py-2.5 px-3 rounded-lg hover:bg-white/10 font-medium"
          >
            صفحه اصلی
          </button>
          <button 
            onClick={() => { navigate?.('catalog'); setMobileMenuOpen(false); }} 
            className="block w-full text-start py-2.5 px-3 rounded-lg hover:bg-white/10 font-medium"
          >
            کاتالوگ دوره‌ها
          </button>
          {user && (
            <button 
              onClick={() => { navigate?.('dashboard'); setMobileMenuOpen(false); }} 
              className="block w-full text-start py-2.5 px-3 rounded-lg hover:bg-white/10 font-medium"
            >
              داشبورد یادگیری
            </button>
          )}
          {user && (user.role === 'owner' || user.role === 'admin') && (
            <button 
              onClick={() => { navigate?.('admin'); setMobileMenuOpen(false); }} 
              className="block w-full text-start py-2.5 px-3 rounded-lg hover:bg-white/10 font-medium flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              پنل مدیریت ادمین
            </button>
          )}

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            {user ? (
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-xl">
                <div>
                  <span className="font-bold block text-sm">{user.name}</span>
                  <span className="text-xs text-[#A29BFE]">{user.email}</span>
                </div>
                <button onClick={() => { onLogout?.(); setMobileMenuOpen(false); }} className="p-2 text-[#6C5CE7]">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => { onOpenLogin?.(); setMobileMenuOpen(false); }} 
                  className="py-3 rounded-xl bg-white/10 font-bold text-center"
                >
                  ورود
                </button>
                <button 
                  onClick={() => { onOpenRegister?.(); setMobileMenuOpen(false); }} 
                  className="py-3 rounded-xl bg-[#F8F9FA] text-[#6C5CE7] font-bold text-center"
                >
                  ثبت‌نام
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
