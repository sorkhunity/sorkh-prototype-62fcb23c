import { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  LayoutDashboard, 
  ShieldCheck, 
  LogOut, 
  LogIn, 
  UserPlus, 
  Menu, 
  X,
  GraduationCap
} from 'lucide-react';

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
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const isAdmin = user && (user.role === 'owner' || user.role === 'admin');

  return (
    <header className="sticky top-0 z-50 bg-[#6C5CE7] text-white shadow-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate?.('/')}>
            <div className="w-12 h-12 bg-white text-[#6C5CE7] rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight flex items-center gap-1.5">
                باروین آکادمی
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-normal">Vibe Coding</span>
              </span>
              <p className="text-xs text-[#A29BFE] font-medium">ساخت نرم‌افزار با هوش مصنوعی</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => navigate?.('/')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                currentRoute === 'landing' ? 'bg-white/20 text-white font-bold' : 'text-[#A29BFE] hover:text-white hover:bg-white/10'
              }`}
            >
              صفحه اصلی
            </button>
            <button
              onClick={() => navigate?.('/catalog')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${
                currentRoute === 'catalog' ? 'bg-white/20 text-white font-bold' : 'text-[#A29BFE] hover:text-white hover:bg-white/10'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>دوره‌ها</span>
            </button>
            {user && (
              <button
                onClick={() => navigate?.('/dashboard')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${
                  currentRoute === 'dashboard' ? 'bg-white/20 text-white font-bold' : 'text-[#A29BFE] hover:text-white hover:bg-white/10'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>داشبورد یادگیری</span>
              </button>
            )}
            {isAdmin && (
              <button
                onClick={() => navigate?.('/admin')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${
                  currentRoute === 'admin' ? 'bg-white/20 text-white font-bold' : 'text-[#A29BFE] hover:text-white hover:bg-white/10'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>پنل مدیریت</span>
              </button>
            )}
          </nav>

          {/* Auth Actions / User Menu */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-3 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-2xl transition border border-white/20"
                >
                  <div className="w-9 h-9 rounded-xl bg-white text-[#6C5CE7] font-bold flex items-center justify-center shadow">
                    {user.name ? user.name.charAt(0) : 'ک'}
                  </div>
                  <div className="text-start">
                    <span className="block text-sm font-bold text-white">{user.name}</span>
                    <span className="block text-[11px] text-[#A29BFE]">
                      {user.role === 'owner' ? 'مدیر کل' : user.role === 'admin' ? 'ادمین' : 'دانش‌آجو'}
                    </span>
                  </div>
                </button>

                {profileDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-56 bg-white text-neutral-800 rounded-2xl shadow-2xl py-2 border border-neutral-100 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2 border-b border-neutral-100">
                      <p className="text-xs text-neutral-400">وارد شده با ایمیل</p>
                      <p className="text-xs font-bold text-neutral-800 truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => { navigate?.('/dashboard'); setProfileDropdownOpen(false); }}
                      className="w-full text-start px-4 py-2.5 text-sm hover:bg-[#F8F9FA] flex items-center gap-2 text-neutral-700 font-medium"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#6C5CE7]" />
                      <span>داشبورد یادگیری من</span>
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => { navigate?.('/admin'); setProfileDropdownOpen(false); }}
                        className="w-full text-start px-4 py-2.5 text-sm hover:bg-[#F8F9FA] flex items-center gap-2 text-neutral-700 font-medium"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#6C5CE7]" />
                        <span>پنل مدیریت سایت</span>
                      </button>
                    )}
                    <div className="border-t border-neutral-100 my-1" />
                    <button
                      onClick={() => { onLogout?.(); setProfileDropdownOpen(false); }}
                      className="w-full text-start px-4 py-2.5 text-sm hover:bg-rose-50 text-rose-600 flex items-center gap-2 font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>خروج از حساب</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenLogin}
                  className="px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10 rounded-xl transition flex items-center gap-1.5"
                >
                  <LogIn className="w-4 h-4" />
                  <span>ورود</span>
                </button>
                <button
                  onClick={onOpenRegister}
                  className="px-5 py-2.5 text-sm font-bold bg-white text-[#6C5CE7] hover:bg-[#F8F9FA] rounded-xl transition shadow-lg flex items-center gap-1.5 transform hover:scale-105"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>ثبت‌نام رایگان</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#6C5CE7] border-t border-white/10 px-4 pt-4 pb-6 space-y-3">
          <button
            onClick={() => { navigate?.('/'); setMobileMenuOpen(false); }}
            className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium hover:bg-white/10 transition"
          >
            صفحه اصلی
          </button>
          <button
            onClick={() => { navigate?.('/catalog'); setMobileMenuOpen(false); }}
            className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium hover:bg-white/10 transition flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>دوره‌های آموزشی</span>
          </button>
          {user && (
            <button
              onClick={() => { navigate?.('/dashboard'); setMobileMenuOpen(false); }}
              className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium hover:bg-white/10 transition flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>داشبورد من</span>
            </button>
          )}
          {isAdmin && (
            <button
              onClick={() => { navigate?.('/admin'); setMobileMenuOpen(false); }}
              className="w-full text-start px-4 py-3 rounded-xl text-sm font-medium hover:bg-white/10 transition flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>پنل مدیریت</span>
            </button>
          )}

          <div className="pt-4 border-t border-white/10">
            {user ? (
              <div className="space-y-3">
                <div className="px-4 py-2 bg-white/10 rounded-xl">
                  <p className="text-xs text-[#A29BFE]">کاربر فعلی</p>
                  <p className="text-sm font-bold">{user.name}</p>
                </div>
                <button
                  onClick={() => { onLogout?.(); setMobileMenuOpen(false); }}
                  className="w-full px-4 py-3 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>خروج از حساب</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { onOpenLogin?.(); setMobileMenuOpen(false); }}
                  className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-bold text-center transition"
                >
                  ورود
                </button>
                <button
                  onClick={() => { onOpenRegister?.(); setMobileMenuOpen(false); }}
                  className="px-4 py-3 bg-white text-[#6C5CE7] hover:bg-[#F8F9FA] rounded-xl text-sm font-bold text-center transition shadow"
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
