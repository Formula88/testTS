/**
 * ============================================================================
 * فصل ۶، بخش ۱: اصول جنریک‌ها (Generics Basics)
 * ============================================================================
 * 
 * جنریک‌ها (Generics) ابزاری هستند برای ساخت کدهای با قابلیت استفاده مجدد (Reusable).
 * به جای اینکه نوع مشخصی مثل number یا any بنویسیم، از یک متغیر نوع (مثل <T>)
 * استفاده می‌کنیم که در زمان فراخوانی مشخص می‌شود.
 */

// ----------------------------------------------------------------------------
// ۱. چرا نباید از any استفاده کنیم و نیاز به Generic داریم؟
// ----------------------------------------------------------------------------

// ❌ حالت نامناسب با any: نوع خروجی گم می‌شود!
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function identityAny(arg: any): any {
  return arg;
}
// const num = identityAny(5); // تایپ num برابر any است و هوشمندی از دست رفت!

//  حالت عالی با Generic (<T>):
// هر نوعی به عنوان ورودی بیاید، دقیقاً همان نوع به عنوان خروجی برمی‌گردد:
export function identity<T>(arg: T): T {
  return arg;
}

export const myString = identity<string>('Salam'); // نوع خروجی: string
export const myNumber = identity(42);              // استنتاج خودکار تایپ‌اسکریپت: number

// ----------------------------------------------------------------------------
// ۲. جنریک با دو یا چند نوع (<T, U>)
// ----------------------------------------------------------------------------

export function makePair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

export const pair1 = makePair('User', 101); // نوع: [string, number]
export const pair2 = makePair(true, ['apple', 'orange']); // نوع: [boolean, string[]]

// ----------------------------------------------------------------------------
// ۳. اینترفیس‌ها و تایپ‌های جنریک (Generic Interfaces / Types)
// ----------------------------------------------------------------------------
// ساخت ساختار استاندارد برای پاسخ‌های API در کل پروژه:

export interface ApiResponse<TData> {
  statusCode: number;
  message: string;
  data: TData; // نوع داده بر اساس هر درخواست متغیر است
  success: boolean;
}

// برای لیست کاربران:
export type UserData = { id: number; name: string };
export const userResponse: ApiResponse<UserData[]> = {
  statusCode: 200,
  message: 'کاربران با موفقیت واکشی شدند',
  data: [
    { id: 1, name: 'Ali' },
    { id: 2, name: 'Zahra' },
  ],
  success: true,
};

// برای جزییات یک محصول:
export type ProductData = { sku: string; price: number };
export const productResponse: ApiResponse<ProductData> = {
  statusCode: 200,
  message: 'محصول یافت شد',
  data: { sku: 'LP-100', price: 950 },
  success: true,
};
