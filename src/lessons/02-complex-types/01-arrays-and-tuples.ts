/**
 * ============================================================================
 * فصل ۲، بخش ۱: آرایه‌ها (Arrays) و تاپل‌ها (Tuples)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// ۱. انواع مختلف تعریف آرایه‌ها
// ----------------------------------------------------------------------------

// سینتکس نوع استاندارد (روش پیشنهادی و خواناتر):
export const scores: number[] = [85, 92, 78, 99];

// سینتکس جنریک (Generic Syntax):
export const names: Array<string> = ['Ali', 'Sara', 'Reza'];

// آرایه با انواع چندگانه (Union در آرایه):
export const mixedList: (string | number)[] = ['Item 1', 100, 'Item 2', 200];

// آرایه‌های چندبعدی (ماتریس):
export const matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

// آرایه‌های فقط خواندنی (Readonly Array) - مقادیر قابل تغییر یا اضافه شدن نیستند:
export const immutableNumbers: readonly number[] = [10, 20, 30];
// immutableNumbers.push(40); // ❌ Error: Property 'push' does not exist on type 'readonly number[]'.
// immutableNumbers[0] = 99;  // ❌ Error: Index signature in type 'readonly number[]' only permits reading.

// ----------------------------------------------------------------------------
// ۲. تاپل‌ها (Tuples)
// ----------------------------------------------------------------------------
// تاپل آرایه‌ای است با طول معین که هر خانه آن دارای نوع از پیش مشخص‌شده است.

// تاپل ساده دو مقداری: [رشته, عدد]
export const userLocation: [string, number] = ['Tehran', 35.6892];

// تاپل با نام‌گذاری فیلدها (Labeled Tuple Elements) - برای خوانایی فوق‌العاده در ادیتور:
export type GeoCoordinate = [latitude: number, longitude: number];
export const tehranCoord: GeoCoordinate = [35.6892, 51.3890];

// تاپل با المان‌های اختیاری (Optional Tuple Elements):
// خانه دوم اختیاری است:
export type UserEntry = [id: number, username: string, email?: string];
export const userWithoutEmail: UserEntry = [1, 'ali88'];
export const userWithEmail: UserEntry = [2, 'reza99', 'reza@example.com'];

// تاپل با عملگر Rest:
// یک عنوان متنی در ابتدا و به دنبال آن هر تعداد عدد:
export type HeaderWithScores = [title: string, ...scores: number[]];
export const examResult: HeaderWithScores = ['Math Final', 18, 19, 15, 20];
