import { useState, useEffect } from 'react';
import { 
  Users, ShoppingBag, ShieldCheck, CheckCircle2, XCircle, 
  Clock, Mail, Award, Search, AlertCircle, RefreshCw
} from 'lucide-react';
import { db, auth } from '../lib/db';
import { PurchaseRequest, UserProfile } from '../lib/types';

export function AdminPanel() {
  const [users, setUsers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<PurchaseRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'purchases' | 'users'>('purchases');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState('');
  const [rejectingId, setRejectingId] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const usersList = await auth.listUsers(searchQuery);
      const purchasesList = await auth.listPurchases();
      setUsers(usersList);
      setPurchases(purchasesList);
    } catch (err: any) {
      setError(err.message || 'خطا در بارگذاری اطلاعات ادمین');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [searchQuery]);

  const handleReviewPurchase = async (purchaseId: string, status: 'approved' | 'rejected', note?: string) => {
    setActionLoading(purchaseId);
    try {
      await auth.reviewPurchase(purchaseId, status, note || (status === 'approved' ? 'تأیید شد' : 'رد شد'));
      await loadData();
    } catch (err: any) {
      alert(err.message || 'خطا در بررسی درخواست');
    } finally {
      setActionLoading(null);
      setRejectingId(null);
      setRejectNote('');
    }
  };

  const handleToggleUserStatus = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
    setActionLoading(userId);
    try {
      await auth.setUserStatus(userId, newStatus);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'خطا در تغییر وضعیت کاربر');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="min-h-[85vh] bg-[#F8F9FA] py-10 px-4 sm:px-6" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-[#6C5CE7] text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-semibold backdrop-blur-md">
              <ShieldCheck className="w-4 h-4 text-[#A29BFE]" />
              <span>پنل مدیریت ارشد باروین آکادمی</span>
            </div>
            <h1 className="text-3xl font-black">مدیریت کاربران و درخواست‌های خرید</h1>
            <p className="text-[#A29BFE] text-sm max-w-xl">
              تأیید درخواست‌های اشتراک پلن‌ها، نظارت بر ثبت‌نام‌ها و مدیریت دسترسی کاربران پلتفرم.
            </p>
          </div>
          
          <button 
            onClick={loadData}
            disabled={loading}
            className="self-start md:self-auto px-5 py-3 rounded-xl bg-white text-[#6C5CE7] hover:bg-[#F8F9FA] transition font-bold text-sm flex items-center gap-2 shadow-lg"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>به‌روزرسانی اطلاعات</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-neutral-200 gap-6">
          <button
            onClick={() => setActiveTab('purchases')}
            className={`pb-4 px-2 font-bold text-base transition relative flex items-center gap-2 ${
              activeTab === 'purchases' ? 'text-[#6C5CE7]' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span>درخواست‌های خرید پلن ({purchases.filter(p => p.status === 'pending').length} معلق)</span>
            {activeTab === 'purchases' && (
              <span className="absolute bottom-0 start-0 right-0 h-1 bg-[#6C5CE7] rounded-t-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`pb-4 px-2 font-bold text-base transition relative flex items-center gap-2 ${
              activeTab === 'users' ? 'text-[#6C5CE7]' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>کاربران پلتفرم ({users.length})</span>
            {activeTab === 'users' && (
              <span className="absolute bottom-0 start-0 right-0 h-1 bg-[#6C5CE7] rounded-t-full" />
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#A29BFE] text-[#6C5CE7] text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Tab 1: Purchases */}
        {activeTab === 'purchases' && (
          <div className="space-y-6">
            {purchases.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-neutral-200 text-center space-y-4">
                <div className="w-16 h-16 bg-[#A29BFE]/20 text-[#F8F9FA] rounded-2xl flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-neutral-800">هیچ درخواست خریدی ثبت نشده است</h3>
                <p className="text-sm text-neutral-500 max-w-md mx-auto">
                  هنگامی که کاربران پلن‌های آموزشی را انتخاب و درخواست خرید ثبت کنند، لیست آن‌ها جهت تأیید اینجا نمایش داده می‌شود.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {purchases.map((purchase) => (
                  <div 
                    key={purchase.id}
                    className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-black text-lg text-neutral-900">{purchase.planName}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          purchase.status === 'pending' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                          purchase.status === 'approved' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                          'bg-[#F8F9FA] text-[#6C5CE7]'
                        }`}>
                          {purchase.status === 'pending' ? 'در انتظار تأیید ادمین' :
                           purchase.status === 'approved' ? 'تأیید شده' : 'رد شده'}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
                        <span className="font-bold text-neutral-800">{purchase.userName}</span>
                        <span className="text-neutral-400">•</span>
                        <span>{purchase.userEmail}</span>
                        <span className="text-neutral-400">•</span>
                        <span className="font-bold text-[#6C5CE7]">
                          {(purchase.amount ?? 0).toLocaleString()} {purchase.currency}
                        </span>
                        <span className="text-neutral-400">•</span>
                        <span className="text-xs text-neutral-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(purchase.created_at).toLocaleDateString('fa-IR')}
                        </span>
                      </div>

                      {purchase.adminNote && (
                        <p className="text-xs bg-neutral-50 p-2.5 rounded-xl border border-neutral-200 text-neutral-600">
                          <strong className="text-neutral-800">یادداشت ادمین:</strong> {purchase.adminNote}
                        </p>
                      )}
                    </div>

                    {purchase.status === 'pending' && (
                      <div className="flex items-center gap-3">
                        {rejectingId === purchase.id ? (
                          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                            <input 
                              type="text" 
                              placeholder="دلیل رد درخواست (حداقل ۱۰ کاراکتر)"
                              value={rejectNote}
                              onChange={(e) => setRejectNote(e.target.value)}
                              className="px-3 py-2 text-xs border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                            />
                            <button
                              onClick={() => {
                                if (rejectNote.length < 10) {
                                  alert('لطفاً دلیل رد را حداقل در ۱۰ کاراکتر بنویسید.');
                                  return;
                                }
                                handleReviewPurchase(purchase.id, 'rejected', rejectNote);
                              }}
                              disabled={actionLoading === purchase.id}
                              className="px-4 py-2 bg-[#6C5CE7] hover:bg-[#6C5CE7] text-white font-bold text-xs rounded-xl transition"
                            >
                              تأیید رد
                            </button>
                            <button
                              onClick={() => setRejectingId(null)}
                              className="px-3 py-2 bg-neutral-200 hover:bg-neutral-300 text-neutral-700 text-xs rounded-xl transition"
                            >
                              انصراف
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={() => handleReviewPurchase(purchase.id, 'approved', 'اشتراک شما با موفقیت تأیید شد')}
                              disabled={actionLoading === purchase.id}
                              className="px-5 py-2.5 bg-[#6C5CE7] hover:bg-[#6C5CE7] text-white font-bold text-xs rounded-xl transition shadow-md shadow-[#6C5CE7]/20 flex items-center gap-1.5"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              <span>تأیید اشتراک</span>
                            </button>
                            <button
                              onClick={() => setRejectingId(purchase.id)}
                              disabled={actionLoading === purchase.id}
                              className="px-5 py-2.5 bg-[#F8F9FA] hover:bg-[#F8F9FA] text-[#6C5CE7] font-bold text-xs rounded-xl transition flex items-center gap-1.5 border border-[#A29BFE]"
                            >
                              <XCircle className="w-4 h-4" />
                              <span>رد درخواست</span>
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Users */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-neutral-400">
                  <Search className="w-4 h-4" />
                </span>
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در نام یا ایمیل کاربران..."
                  className="w-full ps-10 pe-4 py-3 bg-white border border-neutral-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                />
              </div>
              <span className="text-sm font-bold text-neutral-500">
                تعداد کل: {users.length} نفر
              </span>
            </div>

            <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-start text-sm">
                  <thead className="bg-[#A29BFE]/10 text-neutral-700 font-bold border-b border-neutral-200">
                    <tr>
                      <th className="py-4 px-6 text-start">کاربر</th>
                      <th className="py-4 px-6 text-start">ایمیل</th>
                      <th className="py-4 px-6 text-start">نقش</th>
                      <th className="py-4 px-6 text-start">شغل و ایده</th>
                      <th className="py-4 px-6 text-start">وضعیت حساب</th>
                      <th className="py-4 px-6 text-start">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {users.map((u) => {
                      const profile = u.profile as UserProfile;
                      return (
                        <tr key={u.id} className="hover:bg-neutral-50 transition">
                          <td className="py-4 px-6 font-bold text-neutral-900">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-[#6C5CE7] text-white font-bold flex items-center justify-center">
                                {u.name.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold">{u.name}</p>
                                <span className="text-xs text-neutral-400">
                                  عضویت: {new Date(u.created_at).toLocaleDateString('fa-IR')}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-neutral-600">
                            <div className="flex items-center gap-1.5">
                              <Mail className="w-3.5 h-3.5 text-neutral-400" />
                              <span>{u.email}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              u.role === 'owner' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                              u.role === 'admin' ? 'bg-[#F8F9FA] text-[#6C5CE7]' :
                              'bg-neutral-100 text-neutral-700'
                            }`}>
                              {u.role === 'owner' ? 'مالک پلتفرم' : u.role === 'admin' ? 'مدیر' : 'عضو آکادمی'}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="space-y-1 max-w-xs">
                              <p className="font-bold text-xs text-neutral-800 flex items-center gap-1">
                                <Award className="w-3.5 h-3.5 text-[#6C5CE7]" />
                                {profile?.occupation || 'نامشخص'}
                              </p>
                              {profile?.idea && (
                                <p className="text-xs text-neutral-500 truncate" title={profile.idea}>
                                  ایده: {profile.idea}
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              u.status === 'active' ? 'bg-[#F8F9FA] text-[#6C5CE7]' : 'bg-[#F8F9FA] text-[#6C5CE7]'
                            }`}>
                              {u.status === 'active' ? 'فعال' : 'معلق / مسدود'}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            {u.role !== 'owner' && (
                              <button
                                onClick={() => handleToggleUserStatus(u.id, u.status)}
                                disabled={actionLoading === u.id}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                                  u.status === 'active' 
                                    ? 'bg-[#F8F9FA] text-[#6C5CE7] hover:bg-[#F8F9FA] border border-[#A29BFE]' 
                                    : 'bg-[#F8F9FA] text-[#6C5CE7] hover:bg-[#F8F9FA] border border-[#A29BFE]'
                                }`}
                              >
                                {u.status === 'active' ? 'تعلیق حساب' : 'فعال‌سازی'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
