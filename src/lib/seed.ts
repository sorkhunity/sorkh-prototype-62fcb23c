import { Course, Lesson } from './types';

export const COURSES_DATA: Course[] = [
  {
    id: 'course-1',
    title: 'صفر تا صد Vibe Coding و ساخت اپلیکیشن با هوش مصنوعی',
    slug: 'vibe-coding-masterclass',
    description: 'یاد بگیرید چگونه بدون نوشتن حتی یک خط کد سنتی، ایده‌های خام کسب‌وکار خود را با ابزارهای AI (مثل Claude و GPT) به اپلیکیشن‌های کامل تبدیل کنید.',
    category: 'هوش مصنوعی و برنامه‌نویسی',
    level: 'مقدماتی تا پیشرفته',
    duration: '۴ هفته (۲۰ ساعت)',
    instructor: 'دکتر آرش باروین',
    price: 1900000,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessons_count: 12,
    rating: 4.9,
    tags: ['Vibe Coding', 'AI Prompts', 'بدون کد', 'MVP']
  },
  {
    id: 'course-2',
    title: 'طراحی پلتفرم رزرو آنلاین و خدمات زیبایی بدون کدنویسی',
    slug: 'beauty-booking-platform',
    description: 'اختصاصی برای بازاریابان و صاحبان سالن‌ها: ساخت پلتفرم رزرو نوبت، پرداخت و مدیریت مشتریان مشابه نمونه‌های واقعی بازار.',
    category: 'کسب‌وکار و رزرو',
    level: 'متوسط',
    duration: '۳ هفته (۱۴ ساعت)',
    instructor: 'سارا کریمی (مدیر بازاریابی ارشد)',
    price: 1400000,
    image: '/__l5e/assets-v1/85531db0-8da5-4e09-8569-8c196abbae41/prototype-beauty.jpg',
    lessons_count: 8,
    rating: 4.8,
    tags: ['رزرو آنلاین', 'بازاریابی', 'UI/UX']
  },
  {
    id: 'course-3',
    title: 'ساخت اپلیکیشن فروشگاهی و ای-کامرس با ابزارهای No-Code',
    slug: 'ecommerce-no-code',
    description: 'مخصوص طراحان و کارآفرینان: طراحی فروشگاه آنلاین واکنش‌گرا با سبد خرید، اتصال به درگاه و مدیریت محصولات بدون دانش کدنویسی سنتی.',
    category: 'تجارت الکترونیک',
    level: 'مقدماتی',
    duration: '۳ هفته (۱۵ ساعت)',
    instructor: 'علی رضایی (طراح و توسعه‌دهنده No-Code)',
    price: 1600000,
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    lessons_count: 10,
    rating: 4.9,
    tags: ['فروشگاه', 'ای-کامرس', 'UI/UX']
  }
];

export const LESSONS_DATA: Record<string, Lesson[]> = {
  'course-1': [
    {
      id: 'l-101',
      course_id: 'course-1',
      title: 'فصل ۱: وایب کدینگ (Vibe Coding) چیست و چرا انقلاب به پا کرده؟',
      duration: '۴۵ دقیقه',
      video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      summary: 'آشنایی با فلسفه جدید توسعه نرم‌افزار با هوش مصنوعی و نحوه گفت‌وگو با مدل‌های زبانی برای ساخت سیستم‌ها.',
      order_index: 1
    },
    {
      id: 'l-102',
      course_id: 'course-1',
      title: 'فصل ۲: نوشتن پرامپت‌های مهندسی‌شده برای تولید کامپوننت‌ها',
      duration: '۶۰ دقیقه',
      video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      summary: 'چگونه خواسته‌های دقیق خود را به زبان ساده به هوش مصنوعی منتقل کنید تا کدهای تمیز و استاندارد تحویل بگیرید.',
      order_index: 2
    },
    {
      id: 'l-103',
      course_id: 'course-1',
      title: 'فصل ۳: اتصال دیتابیس، احراز هویت و ذخیره‌سازی ابری',
      duration: '۵۵ دقیقه',
      video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      summary: 'پیاده‌سازی کاربران، ثبت‌نام و ذخیره داده‌ها بدون نیاز به نوشتن کدهای پیچیده بک‌اند.',
      order_index: 3
    },
    {
      id: 'l-104',
      course_id: 'course-1',
      title: 'فصل ۴: استقرار نهایی (Deploy) و عرضه محصول به بازار در ۳۰ روز',
      duration: '۵۰ دقیقه',
      video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      summary: 'مراحل انتشار اپلیکیشن روی دامنه اختصاصی و آماده‌سازی برای جذب اولین کاربران واقعی.',
      order_index: 4
    }
  ],
  'course-2': [
    {
      id: 'l-201',
      course_id: 'course-2',
      title: 'فصل ۱: تحلیل نیازهای مشتریان در صنعت سالن‌های زیبایی',
      duration: '۴۰ دقیقه',
      video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      summary: 'بررسی چالش‌های سنتی رزرو وقت و نیازسنجی دقیق بازار هدف.',
      order_index: 1
    },
    {
      id: 'l-202',
      course_id: 'course-2',
      title: 'فصل ۲: طراحی فرم‌های رزرو و تقویم هوشمند',
      duration: '۵0 دقیقه',
      video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      summary: 'پیاده‌سازی تقویم انتخاب ساعت و تاریخ بدون تداخل نوبت‌ها.',
      order_index: 2
    }
  ],
  'course-3': [
    {
      id: 'l-301',
      course_id: 'course-3',
      title: 'فصل ۱: اصول طراحی UI/UX فروشگاهی',
      duration: '۴۵ دقیقه',
      video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      summary: 'چگونه گالری محصولات و کارت‌های جذاب بسازیم که فروش را افزایش دهد.',
      order_index: 1
    }
  ]
};

export const PLANS_DATA = [
  {
    id: 'plan-basic',
    name: 'پلن پایه (مبتدی)',
    price: 490000,
    amount: 490000,
    currency: 'IRT',
    period: 'ماهانه',
    description: 'دسترسی به دوره‌های مقدماتی و انجمن هنرجویان باروین.',
    features: ['دسترسی به دوره‌های پایه', 'پشتیبانی در انجمن', 'آپدیت‌های رایگان ماهانه']
  },
  {
    id: 'plan-pro',
    name: 'پلن تخصصی (حرفه‌ای)',
    price: 1900000,
    amount: 1900000,
    currency: 'IRT',
    period: 'دوره کامل ۳۰ روزه',
    popular: true,
    description: 'کامل‌ترین مسیر برای ساخت و انتشار محصول دیجیتال شخصی با کمک هوش مصنوعی.',
    features: ['دسترسی کامل به تمام دوره‌ها و پلیر درس‌ها', 'گواهینامه پایان دوره معتبر', '۳ جلسه مشاوره اختصاصی با منتورها', 'تضمین ساخت MVP در ۳۰ روز']
  },
  {
    id: 'plan-mentor',
    name: 'بسته اختصاصی منتورینگ',
    price: 400000,
    amount: 400000,
    currency: 'IRT',
    period: 'هر جلسه',
    description: 'جلسه اختصاصی رفع اشکال و معماری پروژه با اساتید ارشد باروین آکادمی.',
    features: ['۴۵ دقیقه جلسه تصویری یک‌به‌یک', 'بازبینی کدهای تولید شده با هوش مصنوعی', 'مشاوره استراتژی بازار و مارکتینگ']
  }
];

export async function seedInitialData() {
  try {
    const existingUsers = await db.query('users', { limit: 1 });
    if (existingUsers.rows.length === 0) {
      // Insert demo users
      await db.insert('users', {
        name: 'سارا کریمی',
        email: 'sarah@market.com',
        role: 'member',
        status: 'active',
        profile: {
          occupation: 'مدیر بازاریابی',
          idea: 'ساخت پلتفرم آنلاین رزرو خدمات زیبایی و سالن‌ها',
          streak_days: 14
        }
      });

      await db.insert('users', {
        name: 'علی رضایی',
        email: 'ali@design.ir',
        role: 'member',
        status: 'active',
        profile: {
          occupation: 'طراح گرافیک',
          idea: 'ساخت اپلیکیشن فروشگاهی صنایع دستی مدرن',
          streak_days: 8
        }
      });

      await db.insert('users', {
        name: 'مدیر باروین',
        email: 'admin@barvin.academy',
        role: 'owner',
        status: 'active',
        profile: {
          occupation: 'مدیر ارشد آکادمی',
          idea: 'آموزش Vibe Coding به نسل جدید کارآفرینان ایرانی'
        }
      });
    }

    // Seed courses if empty
    const existingCourses = await db.query('courses', { limit: 1 });
    if (existingCourses.rows.length === 0) {
      for (const c of COURSES_DATA) {
        await db.insert('courses', c);
      }
    }

    // Seed lessons if empty
    const existingLessons = await db.query('lessons', { limit: 1 });
    if (existingLessons.rows.length === 0) {
      for (const courseId of Object.keys(LESSONS_DATA)) {
        for (const l of LESSONS_DATA[courseId]) {
          await db.insert('lessons', l);
        }
      }
    }

    // Seed sample purchase request if none
    const existingPurchases = await db.query('purchase_requests', { limit: 1 });
    if (existingPurchases.rows.length === 0) {
      await db.insert('purchase_requests', {
        user_name: 'سارا کریمی',
        user_email: 'sarah@market.com',
        plan_id: 'plan-pro',
        plan_name: 'پلن تخصصی (حرفه‌ای)',
        amount: 1900000,
        currency: 'IRT',
        status: 'pending'
      });
    }

    // Seed sample mentor bookings if none
    const existingBookings = await db.query('mentor_bookings', { limit: 1 });
    if (existingBookings.rows.length === 0) {
      await db.insert('mentor_bookings', {
        user_name: 'سارا کریمی',
        mentor_name: 'دکتر آرش باروین',
        topic: 'بررسی معماری دیتابیس اپلیکیشن رزرو زیبایی',
        scheduled_date: '۱۴۰۳/۱۲/۲۵ - ساعت ۱۸:۰۰',
        status: 'confirmed',
        notes: 'پیشنهاد شد از کامپوننت‌های آماده تقویم استفاده شود.'
      });
    }
  } catch (e) {
    console.error('Seeding error:', e);
  }
}
