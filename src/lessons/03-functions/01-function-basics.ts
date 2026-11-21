/**
 * ============================================================================
 * فصل ۳، بخش ۱: تایپ‌گذاری توابع (Functions)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// ۱. تایپ پارامترها و مقدار بازگشتی (Return Type)
// ----------------------------------------------------------------------------

// تابع با نوع بازگشتی صریح:
export function addNumbers(a: number, b: number): number {
  return a + b;
}

// اگر تابعی هیچ مقداری برنگرداند، نوع آن void است:
export function logSystemEvent(eventName: string): void {
  console.log(`[EVENT]: ${eventName}`);
}

// ----------------------------------------------------------------------------
// ۲. پارامترهای اختیاری و پیش‌فرض (Optional & Default Parameters)
// ----------------------------------------------------------------------------

// prefix مقدار پیش‌فرض دارد (نیاز به علامت سوال ندارد و نوع آن به صورت خودکار string است):
// suffix اختیاری است (با علامت ؟):
export function formatGreeting(
  name: string,
  prefix: string = 'سلام',
  suffix?: string,
): string {
  const greeting = `${prefix} ${name}`;
  return suffix ? `${greeting} (${suffix})` : greeting;
}

// ----------------------------------------------------------------------------
// ۳. پارامترهای نامحدود (Rest Parameters)
// ----------------------------------------------------------------------------
// برای توابعی که تعداد نامعلومی ورودی دریافت می‌کنند:

export function calculateAverage(...grades: number[]): number {
  if (grades.length === 0) return 0;
  const total = grades.reduce((sum, current) => sum + current, 0);
  return total / grades.length;
}

// ----------------------------------------------------------------------------
// ۴. تعریف تایپ یک تابع به صورت متغیر (Function Type Aliases)
// ----------------------------------------------------------------------------
// می‌توانید شکل یک تابع را به عنوان یک نوع مستقل تعریف کنید:

export type MathOperation = (x: number, y: number) => number;

export const multiply: MathOperation = (x, y) => x * y;
export const divide: MathOperation = (x, y) => {
  if (y === 0) throw new Error('تقسیم بر صفر مجاز نیست!');
  return x / y;
};

// دریافت تابع به عنوان کال‌بک (Callback Function):
export function executeMath(
  a: number,
  b: number,
  operation: MathOperation,
): number {
  return operation(a, b);
}
