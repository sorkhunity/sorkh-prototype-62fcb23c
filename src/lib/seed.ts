import { Course, Lesson } from './types';
import { db } from './db';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'ساخت اپلیکیشن رزرو زیبایی با هوش مصنوعی (مخصوص سارا)',
    slug: 'beauty-booking-ai',
    description: 'آموزش ساخت پلتفرم حرفه‌ای رزرو نوبت سالن زیبایی با Vibe Coding و بدون نوشتن حتی یک خط کد سنتی.',
    category: 'تجارت الکترونیک',
    price: 1900000,
    level: 'مقدماتی تا پیشرفته',
    duration: '۴ هفته',
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 12,
    rating: 4.9
  },
  {
    id: 'course-2',
    title: 'طراحی و توسعه فروشگاه آنلاین مد و لباس (مخصوص علی)',
    slug: 'fashion-store-vibe',
    description: 'یادگیری کامل ابزارهای هوش مصنوعی تولید کد برای راه‌اندازی فروشگاه اینترنتی پوشاک با درگاه و سبد خرید.',
    category: 'فروشگاه آنلاین',
    price: 1900000,
    level: 'متوسط',
    duration: '۳ هفته',
    coverImage: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    lessonsCount: 10,
    rating: 4.8
  },
  {
    id: 'course-3',
    title: 'مبانی Vibe Coding و پرامپت‌نویسی پیشرفته',
    slug: 'vibe-coding-basics',
    description: 'چگونه به عنوان مدیر یا طراح، ایده‌های خود را به پرامپت‌های دقیق برای هوش مصنوعی تبدیل کنیم.',
    category: 'مبانی هوش مصنوعی',
    price: 490000,
    level: 'مقدماتی',
    duration: '۲ هفته',
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 8,
    rating: 4.9
  }
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'les-1',
    courseId: 'course-1',
    title: 'مقدمه‌ای بر Vibe Coding و ساختار پروژه‌های هوش مصنوعی',
    duration: '۱۵ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    order: 1,
    summary: 'آشنایی با نحوه تعامل با دستیارهای هوش مصنوعی و تفکیک ایده به اجزای قابل اجرا.'
  },
  {
    id: 'les-2',
    courseId: 'course-1',
    title: 'طراحی پایگاه داده و منطق رزرو نوبت سالن زیبایی',
    duration: '۲۲ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    order: 2,
    summary: 'نحوه توصیف جدول‌ها، ساعت‌های کاری و مدیریت رزروها به زبان ساده.'
  },
  {
    id: 'les-3',
    courseId: 'course-1',
    title: 'اتصال درگاه پرداخت و پنل مدیریت مشتریان',
    duration: '۲۸ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    order: 3,
    summary: 'تکمیل محصول نهایی و انتشار آن روی ها ابری اختصاصی.'
  },
  {
    id: 'les-4',
    courseId: 'course-2',
    title: 'طراحی رابط کاربری فروشگاه لباس با Vibe Coding',
    duration: '۲۰ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    order: 1,
    summary: 'ایجاد کاتالوگ محصولات و گالری تصاویر پوشاک.'
  }
];

export const seedDatabase = async () => {
  return seedDatabaseIfEmpty();
};

export const seedDatabaseIfEmpty = async () => {
  try {
    const existingCourses = await db.query('courses', { limit: 1 });
    if (existingCourses.rows.length === 0) {
      for (const c of INITIAL_COURSES) {
        await db.insert('courses', c);
      }
    }
    const existingLessons = await db.query('lessons', { limit: 1 });
    if (existingLessons.rows.length === 0) {
      for (const l of INITIAL_LESSONS) {
        await db.insert('lessons', l);
      }
    }
  } catch (err) {
    console.error('Seeding error:', err);
  }
};
