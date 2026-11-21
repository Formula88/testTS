/**
 * ============================================================================
 * فصل ۷: انواع کمکی و پیش‌ساخته (Built-in Utility Types)
 * ============================================================================
 * 
 * تایپ‌اسکریپت ابزارهای پیش‌ساخته قدرتمندی برای تغییر شکل (Transform) تایپ‌ها دارد
 * تا مجبور نباشیم تایپ‌های تکراری و موازی بسازیم.
 */

export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  publishedAt?: Date;
}

// ----------------------------------------------------------------------------
// ۱. Partial<T> - تمام فیلدها را اختیاری (Optional) می‌کند
// ----------------------------------------------------------------------------
// کاربرد عالی: در عملیات Update/Patch که فقط بخشی از فیلدها ارسال می‌شوند:

export type UpdateArticleDto = Partial<Article>;

export function updateArticle(id: string, updates: UpdateArticleDto) {
  console.log(`بروزرسانی مقاله ${id} با:`, updates);
}

// فقط ارسال فیلد title معتبر است:
updateArticle('art-1', { title: 'عنوان جدید مقاله' });

// ----------------------------------------------------------------------------
// ۲. Required<T> - تمام فیلدهای اختیاری را اجباری می‌کند
// ----------------------------------------------------------------------------
// حتی publishedAt که با ؟ تعریف شده بود، حالا باید حتماً مقدار داشته باشد:

export type CompleteArticle = Required<Article>;

// ----------------------------------------------------------------------------
// ۳. Readonly<T> - تمام فیلدها را غیرقابل ویرایش (Read-Only) می‌کند
// ----------------------------------------------------------------------------

export type ImmutableArticle = Readonly<Article>;

// ----------------------------------------------------------------------------
// ۴. Pick<T, Keys> - فقط فیلدهای خاصی را انتخاب و استخراج می‌کند
// ----------------------------------------------------------------------------
// کاربرد: نمایش خلاصه در کارت یا لیست مقالات (بدون متغیرهای سنگین):

export type ArticlePreview = Pick<Article, 'id' | 'title'>;

export const previewItem: ArticlePreview = {
  id: 'art-10',
  title: 'آموزش تایپ‌اسکریپت به زبان ساده',
};

// ----------------------------------------------------------------------------
// ۵. Omit<T, Keys> - برعکس Pick؛ فیلدهای مشخصی را حذف می‌کند
// ----------------------------------------------------------------------------
// کاربرد: فرم ایجاد مقاله جدید (چون id هنوز در دیتابیس ساخته نشده و نباید در فرم باشد):

export type CreateArticleDto = Omit<Article, 'id' | 'publishedAt'>;

export const newPost: CreateArticleDto = {
  title: 'ری‌اکت ۱۹ و ویژگی‌های جدید',
  content: 'متن کامل مقاله...',
  author: 'Ali',
};

// ----------------------------------------------------------------------------
// ۶. ReturnType<T> و Parameters<T> - استخراج نوع از توابع موجود
// ----------------------------------------------------------------------------

export function calculateTax(income: number, rate: number): { net: number; tax: number } {
  const tax = income * rate;
  return { net: income - tax, tax };
}

// استخراج خودکار تایپ خروجی تابع:
export type TaxResult = ReturnType<typeof calculateTax>; // { net: number; tax: number }

// استخراج تایپ ورودی‌های تابع به صورت تاپل:
export type TaxParams = Parameters<typeof calculateTax>; // [income: number, rate: number]
