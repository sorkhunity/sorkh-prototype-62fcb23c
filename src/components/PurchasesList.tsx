import { useState } from 'react';
import { ShoppingBag, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import { PurchaseRequest } from '../lib/types';

interface PurchasesListProps {
  purchases: PurchaseRequest[];
  onReview: (id: string, status: 'approved' | 'rejected', note?: string) => void;
  actionLoading: string | null;
}

export function PurchasesList({ purchases = [], onReview, actionLoading }: PurchasesListProps) {
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState('');

  if (purchases.length === 0) {
    return (
      <div className="bg-white p-12 rounded-3xl border border-neutral-200 text-center space-y-4">
        <div className="w-16 h-16 bg-[#A29BFE]/20 text-[#6C5CE7] rounded-2xl flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-neutral-800">هیچ درخواست خریدی ثبت نشده است</h3>
        <p className="text-sm text-neutral-500 max-w-md mx-auto">
          هنگامی که کاربران پلن‌های آموزشی را انتخاب و درخواست خرید ثبت کنند، لیست آن‌ها جهت تأیید اینجا نمایش داده می‌شود.
        </p>
      </div>
    );
  }

  return (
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
                purchase.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                purchase.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                'bg-rose-100 text-rose-700'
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
                      onReview?.(purchase.id, 'rejected', rejectNote);
                    }}
                    disabled={actionLoading === purchase.id}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition"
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
                    onClick={() => onReview?.(purchase.id, 'approved', 'اشتراک شما با موفقیت تأیید شد')}
                    disabled={actionLoading === purchase.id}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition shadow-md shadow-emerald-600/20 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>تأیید اشتراک</span>
                  </button>
                  <button
                    onClick={() => setRejectingId(purchase.id)}
                    disabled={actionLoading === purchase.id}
                    className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs rounded-xl transition flex items-center gap-1.5 border border-rose-200"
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
  );
}
