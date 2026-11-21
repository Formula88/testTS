/**
 * ============================================================================
 * فصل ۶، بخش ۲: محدودیت‌های جنریک (Generic Constraints) و عملگر keyof
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// ۱. محدود کردن نوع جنریک با کلمه کلیدی extends
// ----------------------------------------------------------------------------
// گاهی نمی‌خواهیم T «هر چیزی» باشد، بلکه باید یک سری ویژگی‌های حداقلی داشته باشد:

export interface HasLength {
  length: number;
}

// تابع زیر فقط ورودی‌هایی را می‌پذیرد که ویژگی length داشته باشند (مثل string یا Array):
export function logLength<T extends HasLength>(item: T): number {
  console.log(`طول این آیتم: ${item.length}`);
  return item.length;
}

logLength('Hello World');     //  string دارای length است
logLength([1, 2, 3, 4]);     //  Array دارای length است
logLength({ length: 10 });   //  آبجکت دارای فیلد length است
// logLength(12345);         // ❌ Error: Type 'number' has no property 'length'.

// ----------------------------------------------------------------------------
// ۲. ترکیب Generic با keyof (گرفتن امن فیلدهای یک آبجکت)
// ----------------------------------------------------------------------------
/**
 * 💡 keyof چیست؟
 * تمام کلیدهای یک شیء را به صورت یک Union از مقادیر متنی استخراج می‌کند.
 * مثلاً keyof { id: number; title: string } می‌شود: "id" | "title"
 */

export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export const book = {
  isbn: '978-0132350884',
  title: 'Clean Code',
  pages: 464,
};

// خروجی titleExact دقیقاً رشته است و تایپ‌اسکریپت نام فیلد را چک می‌کند:
export const bookTitle = getProperty(book, 'title'); // string
export const bookPages = getProperty(book, 'pages'); // number

// ❌ خطای کامپایلر در صورت نوشتن غلط املایی یا کلید ناموجود:
// getProperty(book, 'publisher'); // Error: Argument of type '"publisher"' is not assignable to parameter of type '"isbn" | "title" | "pages"'.

// ----------------------------------------------------------------------------
// ۳. مقدار پیش‌فرض برای جنریک‌ها (Default Generic Values)
// ----------------------------------------------------------------------------

export interface PaginatedResult<T = string> {
  page: number;
  pageSize: number;
  items: T[];
}

// اگر نوعی پاس ندهیم، به صورت پیش‌فرض string در نظر گرفته می‌شود:
export const defaultList: PaginatedResult = {
  page: 1,
  pageSize: 10,
  items: ['الف', 'ب', 'ج'],
};
