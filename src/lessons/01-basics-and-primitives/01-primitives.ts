/**
 * ============================================================================
 * فصل ۱: انواع اولیه (Primitive Types) و پایه‌ای در تایپ‌اسکریپت
 * ============================================================================
 * 
 * تایپ‌اسکریپت (TypeScript) یک سوپراست (Superset) تایپ‌شده برای جاوااسکریپت است.
 * یعنی تمام کدهای معتبر جاوااسکریپت در تایپ‌اسکریپت نیز معتبر هستند،
 * اما تایپ‌اسکریپت در زمان توسعه (Compile-Time) نوع متغیرها را بررسی می‌کند.
 */

// ----------------------------------------------------------------------------
// ۱. انواع داده‌ای ابتدایی (Basic Primitives)
// ----------------------------------------------------------------------------

// تعریف نوع به شکل صریح (Explicit Typing):
export const userName: string = 'Ali';
export const userAge: number = 25;
export const isStudent: boolean = true;

// اعداد می‌توانند صحیح، اعشاری، دودویی، هگزادسیمال یا با جداکننده عددی (_) باشند:
export const decimalNumber: number = 10;
export const floatNumber: number = 3.14;
export const binaryNumber: number = 0b1010;
export const bigReadableNumber: number = 1_000_000; // خوانایی بالاتر با آندرلاین

// BigInt و Symbol (انواع مدرن جاوااسکریپت):
export const largeId: bigint = 9007199254740991n;
export const uniqueKey: symbol = Symbol('uniqueKey');

// ----------------------------------------------------------------------------
// ۲. استنتاج نوع (Type Inference)
// ----------------------------------------------------------------------------
// اگر خودمان نوع را ننویسیم، کامپایلر تایپ‌اسکریپت بر اساس مقدار اولیه نوع را حدس می‌زند:

export const inferredCity = 'Tehran'; // تایپ‌اسکریپت متوجه می‌شود که این string است.
// ❌ خطای کامپایلر در صورت انتساب نوع نامعتبر:
// inferredCity = 123; // Error: Type 'number' is not assignable to type 'string'.

export const fixedCountry = 'Iran'; 
// چون با const تعریف شده، تایپ آن دقیقاً مقدار "Iran" است (Literal Type)، نه صرفاً string!

// ----------------------------------------------------------------------------
// ۳. انواع تهی: null و undefined
// ----------------------------------------------------------------------------
// در تایپ‌اسکریپت با فعال بودن strictNullChecks (پیش‌فرض مدرن)، null و undefined انواع جداگانه‌ای هستند.

export const emptyValue: null = null;
export const notAssigned: undefined = undefined;

// یک متغیر می‌تواند چند نوعی باشد (Union Type) مثلاً یا رشته باشد یا هنوز مقدار نداشته باشد:
export let optionalNickname: string | null = null;
optionalNickname = 'Coder'; // معتبر است
optionalNickname = null;    // معتبر است

// ----------------------------------------------------------------------------
// ۴. نوع‌های خاص: any در برابر unknown و never
// ----------------------------------------------------------------------------

/**
 * ⚠️ ۱. نوع any:
 * چک‌کردن نوع را کاملاً غیرفعال می‌کند! استفاده از آن توصیه نمی‌شود چون امنیت تایپ‌اسکریپت را از بین می‌برد.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export let unsafeValue: any = 'Hello';
unsafeValue = 42;
unsafeValue = { test: true };
// unsafeValue.nonExistentMethod(); // تایپ‌اسکریپت خطایی نمی‌گیرد اما در رانتایم کرش می‌کند!

/**
 *  ۲. نوع unknown (جایگزین امن برای any):
 * یعنی نمی‌دانیم مقدار چیست، و تا زمانی که نوع آن را بررسی (Narrowing) نکنیم، اجازه استفاده نمی‌دهد.
 */
export const safeUnknown: unknown = 'Hello TypeScript';

// ❌ خطای کامپایلر:
// safeUnknown.toUpperCase(); // Error: 'safeUnknown' is of type 'unknown'.

//  روش صحیح کار با unknown:
if (typeof safeUnknown === 'string') {
  // اینجا تایپ‌اسکریپت می‌فهمد safeUnknown قطعاً string است:
  console.log(safeUnknown.toUpperCase());
}

/**
 * ⛔ ۳. نوع never:
 * نشان‌دهنده مقداری است که هیچ‌گاه رخ نخواهد داد.
 * معمولاً برای توابعی که ارور پرتاب می‌کنند یا حلقه بینهایت دارند استفاده می‌شود:
 */
export function throwProjectError(message: string): never {
  throw new Error(`خطای سیستمی: ${message}`);
}
