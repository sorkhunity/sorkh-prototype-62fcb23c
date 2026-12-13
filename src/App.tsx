import { useState, useEffect } from 'react';
import { auth, db } from './lib/db';
import { seedInitialData } from './lib/seed';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { CatalogPage } from './components/CatalogPage';
import { LessonPlayer } from './components/LessonPlayer';
import { DashboardPage } from './components/DashboardPage';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [currentRoute, setCurrentRoute] = useState<string>('landing');
  const [routeParam, setRouteParam] = useState<string | null>(null);
  
  // Auth Modal State
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);

  const [authError, setAuthError] = useState<string | null>(null);

  // Seed initial data and check auth
  useEffect(() => {
    seedInitialData().then(() => {
      checkAuth();
    }).catch(err => {
      console.error(err);
      setAuthError('خطا در راه‌اندازی اولیه سیستم');
      setLoadingAuth(false);
    });

    const handleHashChange = () => {
      parseRoute();
    };

    window.addEventListener('hashchange', handleHashChange);
    parseRoute();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const checkAuth = async () => {
    try {
      setAuthError(null);
      setLoadingAuth(true);
      const me = await auth.me();
      setCurrentUser(me.user);
    } catch (err: any) {
      console.error('Auth check error:', err);
      setAuthError(err?.message || 'خطا در بارگذاری اطلاعات کاربر');
    } finally {
      setLoadingAuth(false);
    }
  };

  const parseRoute = () => {
    const hash = window.location.hash.replace('#', '') || '/';
    const parts = hash.split('/').filter(Boolean);

    if (parts.length === 0 || parts[0] === 'home' || parts[0] === 'landing') {
      setCurrentRoute('landing');
      setRouteParam(null);
    } else if (parts[0] === 'catalog') {
      setCurrentRoute('catalog');
      setRouteParam(parts[1] || null);
    } else if (parts[0] === 'lesson') {
      setCurrentRoute('lesson');
      setRouteParam(parts[1] || null);
    } else if (parts[0] === 'dashboard') {
      setCurrentRoute('dashboard');
      setRouteParam(null);
    } else if (parts[0] === 'admin') {
      setCurrentRoute('admin');
      setRouteParam(null);
    } else {
      setCurrentRoute('landing');
      setRouteParam(null);
    }
  };

  const navigate = (route: string) => {
    window.location.hash = route;
  };

  const handleLogout = async () => {
    await auth.logout();
    setCurrentUser(null);
    navigate('/');
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center" dir="rtl">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#6C5CE7] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-neutral-600 font-medium">در حال بارگذاری باروین آکادمی...</p>
        </div>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4" dir="rtl">
        <div className="text-center space-y-4 bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm max-w-md w-full">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto text-2xl font-black">!</div>
          <h2 className="text-xl font-black text-neutral-900">خطای اتصال</h2>
          <p className="text-neutral-600 text-sm">{authError}</p>
          <button
            onClick={() => checkAuth()}
            className="w-full py-3 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold rounded-xl transition shadow-md shadow-[#6C5CE7]/20"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-neutral-900 font-sans selection:bg-[#6C5CE7] selection:text-white" dir="rtl">
      <Navbar 
        currentRoute={currentRoute}
        navigate={navigate}
        user={currentUser}
        onOpenLogin={() => setAuthModalMode('login')}
        onOpenRegister={() => setAuthModalMode('register')}
        onLogout={handleLogout}
      />

      <main className="min-h-[calc(100vh-80px)]">
        {currentRoute === 'landing' && (
          <LandingPage 
            currentUser={currentUser}
            onNavigate={navigate}
            onOpenAuth={() => setAuthModalMode('register')}
            onSelectCourse={(courseId) => navigate(`/lesson/${courseId}`)}
          />
        )}

        {currentRoute === 'catalog' && (
          <CatalogPage 
            onSelectCourse={(courseId) => navigate(`/lesson/${courseId}`)}
            onOpenAuth={() => setAuthModalMode('register')}
          />
        )}

        {currentRoute === 'lesson' && (
          <LessonPlayer 
            courseId={routeParam}
            onBackToCatalog={() => navigate('/catalog')}
            onOpenDashboard={() => navigate('/dashboard')}
          />
        )}

        {currentRoute === 'dashboard' && (
          <DashboardPage 
            onOpenCatalog={() => navigate('/catalog')}
            onOpenPlayer={(courseId) => navigate(`/lesson/${courseId}`)}
          />
        )}

        {currentRoute === 'admin' && (
          <AdminPanel 
            currentUser={currentUser}
            onNavigate={navigate}
          />
        )}
      </main>

      {/* Auth Modal */}
      {authModalMode && (
        <AuthModal 
          mode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onSuccess={() => {
            checkAuth();
            setAuthModalMode(null);
          }}
          switchToRegister={() => setAuthModalMode('register')}
          switchToLogin={() => setAuthModalMode('login')}
        />
      )}
    </div>
  );
}
