import { useState } from 'react';
import { ArrowRight, BookOpen, Star, Users, CheckCircle, Sparkles, Play } from 'lucide-react';

interface LandingHeroProps {
  currentUser: any;
  onNavigate: (route: string) => void;
  onOpenAuth: () => void;
  onSelectCourse: (id: string) => void;
}

export function LandingHero({ currentUser, onNavigate, onOpenAuth, onSelectCourse }: LandingHeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#6C5CE7]/10 via-[#F8F9FA] to-[#F8F9FA] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-8 text-right">
            <div className="inline-flex items-center gap-2 bg-[#6C5CE7]/10 text-[#6C5CE7] px-4 py-2 rounded-full text-xs font-black shadow-sm">
              <Sparkles className="w-4 h-4" />
              <span>پلتفرم جامع آموزش تجارت الکترونیک و دیجیتال مارکتینگ</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-900 leading-tight">
              مسیر پیشرفت کسب‌وکار آنلاین با <span className="text-[#6C5CE7]">باروین آکادمی</span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
              از صفر تا صد فروش آنلاین، دیجیتال مارکتینگ، تحلیل داده و مدیریت مشتری را با اساتید مجرب و دوره‌های تعاملی بیاموزید و کسب‌وکار خود را متحول کنید.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate?.('catalog')}
                className="px-8 py-4 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold rounded-2xl transition shadow-lg shadow-[#6C5CE7]/30 flex items-center gap-3 text-sm"
              >
                <span>مشاهده دوره‌های آموزشی</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {!currentUser && (
                <button
                  onClick={onOpenAuth}
                  className="px-8 py-4 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-200 font-bold rounded-2xl transition text-sm shadow-sm"
                >
                  عضویت رایگان در آکادمی
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-200/80">
              <div>
                <div className="text-2xl font-black text-neutral-900">+۵۰</div>
                <div className="text-xs text-neutral-500 font-medium">دوره تخصصی کاربردی</div>
              </div>
              <div>
                <div className="text-2xl font-black text-neutral-900">+۱۲,۰۰۰</div>
                <div className="text-xs text-neutral-500 font-medium">دانشجوی فعال موفق</div>
              </div>
              <div>
                <div className="text-2xl font-black text-neutral-900">۹۸٪</div>
                <div className="text-xs text-neutral-500 font-medium">رضایت دانشجویان</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#6C5CE7] to-[#A29BFE] rounded-3xl opacity-20 blur-xl"></div>
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white">
                <img 
                  src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg" 
                  alt="باروین آکادمی - تجارت الکترونیک"
                  className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
                />
                <div className="absolute bottom-4 right-4 left-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6C5CE7] text-white flex items-center justify-center font-bold">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-neutral-900">محبوب‌ترین دوره</div>
                      <div className="text-[10px] text-neutral-500">استراتژی فروش حرفه‌ای در اینستاگرام</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => onSelectCourse?.('1')} 
                    className="px-3 py-1.5 bg-[#6C5CE7] text-white text-xs font-bold rounded-xl hover:bg-[#5b4be2] transition"
                  >
                    شروع یادگیری
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
