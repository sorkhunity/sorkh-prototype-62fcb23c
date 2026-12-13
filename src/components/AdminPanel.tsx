import { useState, useEffect } from 'react';
import { Users, ShoppingBag, ShieldCheck, UserCheck, UserX, CheckCircle2, XCircle, Search, Clock, Sparkles } from 'lucide-react';
import { db, auth } from '../lib/db';
import { PurchaseRequest } from '../lib/types';
import { UsersList } from './UsersList';
import { PurchasesList } from './PurchasesList';

interface AdminPanelProps {
  currentUser: any;
  onNavigate: (route: string) => void;
}

export function AdminPanel({ currentUser, onNavigate }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'purchases'>('users');
  const [users, setUsers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<PurchaseRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    loadAdminData();
  }, [searchQuery]);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      // Fetch users
      const uRes = await auth.listUsers(searchQuery);
      setUsers(uRes.users || []);

      // Fetch purchases
      const pRes = await auth.listPurchases();
      setPurchases(pRes.purchases || []);
    } catch (err) {
      console.error('Error loading admin data:', err);
      setError('خطا در بارگذاری اطلاعات پنل مدیریت. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const handleSetStatus = async (userId: string, status: 'active' | 'suspended') => {
    try {
      setActionLoading(userId);
      await auth.setUserStatus(userId, status);
      await loadAdminData();
    } catch (err: any) {
      alert(err.message || 'خطا در تغییر وضعیت کاربر');
    } finally {
      setActionLoading(null);
    }
  };

  const handleSetRole = async (userId: string, role: 'admin' | 'member') => {
    try {
      setActionLoading(userId);
      await auth.setUserRole(userId, role);
      await loadAdminData();
    } catch (err: any) {
      alert(err.message || 'خطا در تغییر نقش کاربر');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReviewPurchase = async (purchaseId: string, status: 'approved' | 'rejected', note?: string) => {
    try {
      setActionLoading(purchaseId);
      await auth.reviewPurchase(purchaseId, status, note || '');
      await loadAdminData();
    } catch (err: any) {
      alert(err.message || 'خطا در بررسی درخواست خرید');
    } finally {
      setActionLoading(null);
    }
  };

  if (currentUser?.role !== 'owner' && currentUser?.role !== 'admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-neutral-900">دسترسی محدود</h2>
        <p className="text-neutral-600 max-w-md mx-auto">
          شما دسترسی لازم برای مشاهده پنل مدیریت را ندارید. این بخش مخصوص مدیران و صاحبان باروین آکادمی است.
        </p>
        <button
          onClick={() => onNavigate?.('/')}
          className="px-6 py-3 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold rounded-xl transition shadow-md shadow-[#6C5CE7]/20"
        >
          بازگشت به صفحه اصلی
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-[#6C5CE7] font-bold text-xs mb-1">
            <Sparkles className="w-4 h-4" />
            <span>مدیریت سیستم باروین آکادمی</span>
          </div>
          <h1 className="text-2xl font-black text-neutral-900">پنل مدیریت ادمین</h1>
        </div>

        <div className="flex items-center gap-2 bg-neutral-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'users' ? 'bg-[#6C5CE7] text-white shadow-md shadow-[#6C5CE7]/20' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>کاربران ({users.length})</span>
          </button>
          
          <button
            onClick={() => setActiveTab('purchases')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'purchases' ? 'bg-[#6C5CE7] text-white shadow-md shadow-[#6C5CE7]/20' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>درخواست‌های خرید ({purchases.filter(p => p.status === 'pending').length} معلق)</span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'users' ? (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="جستجوی نام یا ایمیل کاربر..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-4 py-3 bg-white border border-neutral-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
              />
            </div>
            <p className="text-xs text-neutral-500 font-medium">نمایش کل کاربران ثبت‌نام شده در پلتفرم</p>
          </div>

          <UsersList 
            users={users}
            onToggleStatus={handleSetStatus}
            onToggleRole={handleSetRole}
            currentUserRole={currentUser?.role}
            actionLoading={actionLoading}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-xs text-neutral-500 font-medium">بررسی و تأیید یا رد درخواست‌های خرید پلن‌های آموزشی کاربران</p>
          <PurchasesList 
            purchases={purchases}
            onReview={handleReviewPurchase}
            actionLoading={actionLoading}
          />
        </div>
      )}

    </div>
  );
}
