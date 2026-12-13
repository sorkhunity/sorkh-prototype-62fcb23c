import { db } from "../lib/db";
import { Course, Lesson } from "../lib/types";

export async function seedDatabase() {
  try {
    const existingCourses = await db.query("courses", { limit: 1 });
    if (existingCourses.rows.length > 0) {
      return; // Already seeded
    }

    // Seed Courses
    const c1 = await db.insert("courses", {
      title: "مسترکلاس وایب‌کدینگ: ساخت اپلیکیشن زیبایی سارا",
      slug: "vibe-coding-beauty-app",
      description: "یادگیری کامل پرامپت‌نویسی پیشرفته و تبدیل ایده پلتفرم رزرو خدمات زیبایی به یک نرم‌افزار کامل بدون کدنویسی سنتی.",
      category: "وایب‌کدینگ و هوش مصنوعی",
      level: "مقدماتی تا پیشرفته",
      price: 1900000,
      duration: "۱۸ ساعت ویدیو آموزشی",
      image: "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg",
      instructor: "دکتر آرش باروین",
      rating: 4.9,
      students_count: 342,
    });

    const c2 = await db.insert("courses", {
      title: "صفر تا صد ساخت اپلیکیشن فروشگاهی با AI (پروژه علی)",
      slug: "ai-store-app-dev",
      description: "طراحی، ساخت و انتشار اپلیکیشن فروشگاهی مدرن با ابزارهای هوش مصنوعی بدون نیاز به دانش قبلی برنامه‌نویسی.",
      category: "فروشگاه‌ساز هوشمند",
      level: "عمومی",
      price: 490000,
      duration: "۱۲ ساعت ویدیو کاربردی",
      image: "/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg",
      instructor: "سارا رضایی",
      rating: 4.8,
      students_count: 512,
    });

    const c3 = await db.insert("courses", {
      title: "مهارت‌های پرامپت‌نویسی پیشرفته برای توسعه‌دهندگان بدون کد",
      slug: "advanced-prompt-engineering",
      description: "تکنیک‌های حرفه‌ای گفت‌وگو با مدل‌های هوش مصنوعی برای تولید کدهای تمیز، رفع باگ‌های پیچیده و معماری سیستم.",
      category: "مهندسی پرامپت",
      level: "پیشرفته",
      price: 1900000,
      duration: "۱۵ ساعت تمرین عملی",
      image: "/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg",
      instructor: "نیما کامرانی",
      rating: 5.0,
      students_count: 189,
    });

    const c4 = await db.insert("courses", {
      title: "بسته منتورینگ خصوصی و شتاب‌دهی ایده تا محصول",
      slug: "private-mentoring-package",
      description: "جلسات هفتگی یک‌به‌یک با متخصصان وایب‌کدینگ برای بررسی چالش‌ها، بهینه‌سازی پرامپت‌ها و لانچ نهایی محصول.",
      category: "منتورینگ اختصاصی",
      level: "ویژه",
      price: 400000,
      duration: "۴ جلسه اختصاصی ماهانه",
      image: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
      instructor: "تیم ارشد باروین",
      rating: 4.9,
      students_count: 95,
    });

    // Seed Lessons for Course 1
    const courseId1 = (c1 as Course).id;
    await db.insert("lessons", {
      course_id: courseId1,
      title: "فصل ۱: مقدمه‌ای بر وایب‌کدینگ و ذهنیات محصول",
      duration: "۲۵ دقیقه",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      summary: "آشنایی با فلسفه خلق نرم‌افزار بدون کدنویسی و نحوه تعامل موثر با هوش مصنوعی.",
      order_index: 1,
    });

    await db.insert("lessons", {
      course_id: courseId1,
      title: "فصل ۲: طراحی ایده پلتفرم رزرو زیبایی (داستان سارا)",
      duration: "۴۰ دقیقه",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      summary: "چگونه ایده مارکت‌پیس خدمات زیبایی را ساختاردهی و به زبان پرامپت تبدیل کنیم.",
      order_index: 2,
    });

    await db.insert("lessons", {
      course_id: courseId1,
      title: "فصل ۳: ساخت پایگاه داده و منطق سمت سرور با هوش مصنوعی",
      duration: "۵۵ دقیقه",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      summary: "پیاده‌سازی احراز هویت، جدول رزروها و اتصالات دیتابیس بدون نوشتن حتی یک خط کد دستی.",
      order_index: 3,
    });

    await db.insert("lessons", {
      course_id: courseId1,
      title: "فصل ۴: تست نهایی، انتشار و بازاریابی محصول دیجیتال",
      duration: "۳۵ دقیقه",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      summary: "آماده‌سازی اپلیکیشن برای جذب اولین کاربران واقعی و شروع درآمدزایی.",
      order_index: 4,
    });

    // Seed Lessons for Course 2
    const courseId2 = (c2 as Course).id;
    await db.insert("lessons", {
      course_id: courseId2,
      title: "فصل ۱: چطور یک طراح گرافیک فروشگاه اختصاصی می‌سازد؟",
      duration: "۳۰ دقیقه",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      summary: "تبدیل طرح‌های فیگما به رابط کاربری تعاملی با کمک ابزارهای AI.",
      order_index: 1,
    });

    await db.insert("lessons", {
      course_id: courseId2,
      title: "فصل ۲: افزودن سبد خرید، درگاه و مدیریت محصولات",
      duration: "۵۰ دقیقه",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      summary: "مدیریت کاتالوگ کالاها و سبد خرید پیشرفته با پرامپت‌نویسی دقیق.",
      order_index: 2,
    });

  } catch (err) {
    console.error("Error seeding database:", err);
  }
}
