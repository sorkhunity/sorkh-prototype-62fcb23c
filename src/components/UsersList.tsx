import { Users, Shield, UserCheck, UserX, Clock, Mail } from 'lucide-react';

interface UsersListProps {
  users: any[];
  onToggleStatus: (userId: string, currentStatus: string) => void;
  onToggleRole: (userId: string, currentRole: string) => void;
  actionLoading: string | null;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export function UsersList({ users = [], onToggleStatus, onToggleRole, actionLoading, searchQuery, setSearchQuery }: UsersListProps) {
  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm flex items-center gap-3">
        <Users className="w-5 h-5 text-neutral-400 mr-2" />
        <input 
          type="text"
          placeholder="جستجوی کاربران بر اساس نام یا ایمیل..."
          value={searchQuery}
          onChange={(e) => setSearchQuery?.(e.target.value)}
          className="w-full bg-transparent border-none focus:outline-none text-neutral-800 text-sm"
        />
      </div>

      {users.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-neutral-200 text-center space-y-4">
          <div className="w-16 h-16 bg-[#A29BFE]/20 text-[#6C5CE7] rounded-2xl flex items-center justify-center mx-auto">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-neutral-800">هیچ کاربری یافت نشد</h3>
          <p className="text-sm text-neutral-500 max-w-md mx-auto">
            کاربری با عبارت جستجو شده تطابق ندارد.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {users.map((u) => (
            <div 
              key={u.id}
              className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#6C5CE7]/30 transition"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] text-white font-black text-lg flex items-center justify-center shadow-md shadow-[#6C5CE7]/20 flex-shrink-0">
                  {u.name?.charAt(0) || 'ک'}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h4 className="font-black text-base text-neutral-900">{u.name}</h4>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      u.role === 'owner' ? 'bg-purple-100 text-purple-700' :
                      u.role === 'admin' ? 'bg-indigo-100 text-indigo-700' :
                      'bg-neutral-100 text-neutral-700'
                    }`}>
                      {u.role === 'owner' ? 'مدیر ارشد' : u.role === 'admin' ? 'ادمین' : 'کاربر عضو'}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {u.status === 'active' ? 'فعال' : 'معلق'}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" />
                      {u.email}
                    </span>
                    {u.profile?.occupation && (
                      <>
                        <span>•</span>
                        <span>شغل: {u.profile.occupation}</span>
                      </>
                    )}
                    {u.profile?.idea && (
                      <>
                        <span>•</span>
                        <span>ایده: {u.profile.idea}</span>
                      </>
                    )}
                  </div>

                  <div className="text-[11px] text-neutral-400 flex items-center gap-1 pt-1">
                    <Clock className="w-3 h-3" />
                    عضویت: {new Date(u.created_at).toLocaleDateString('fa-IR')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end md:self-center">
                <button
                  onClick={() => onToggleRole?.(u.id, u.role)}
                  disabled={actionLoading === u.id || u.role === 'owner'}
                  className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5 disabled:opacity-50"
                  title="تغییر نقش دسترسی"
                >
                  <Shield className="w-3.5 h-3.5 text-[#6C5CE7]" />
                  <span>تغییر نقش</span>
                </button>

                <button
                  onClick={() => onToggleStatus?.(u.id, u.status)}
                  disabled={actionLoading === u.id || u.role === 'owner'}
                  className={`px-4 py-2 font-bold text-xs rounded-xl transition flex items-center gap-1.5 disabled:opacity-50 ${
                    u.status === 'active'
                      ? 'bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200'
                  }`}
                >
                  {u.status === 'active' ? (
                    <>
                      <UserX className="w-3.5 h-3.5" />
                      <span>تعلیق اکانت</span>
                    </>
                  ) : (
                    <>
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>فعال‌سازی</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
