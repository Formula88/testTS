/**
 * ============================================================================
 * فصل ۱، بخش ۲: انواع لیتِرال (Literal Types) و تبدیل نوع (Assertions)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// ۱. انواع لیتِرال (Literal Types)
// ----------------------------------------------------------------------------
// در تایپ‌اسکریپت می‌توانیم یک مقدار مشخص را به عنوان نوع تعیین کنیم!

// فقط می‌تواند یکی از سه حالت مجاز باشد:
export type ThemeMode = 'light' | 'dark' | 'system';

export let currentTheme: ThemeMode = 'dark';
currentTheme = 'light'; //  مجاز
// currentTheme = 'blue'; // ❌ Error: Type '"blue"' is not assignable to type 'ThemeMode'.

// اعداد به عنوان لیتِرال:
export type HttpStatus = 200 | 201 | 400 | 404 | 500;
export const successResponse: HttpStatus = 200;

// ----------------------------------------------------------------------------
// ۲. تبدیل نوع (Type Assertion با کلمه کلیدی as)
// ----------------------------------------------------------------------------
// زمانی استفاده می‌شود که ما به عنوان برنامه‌نویس از نوع یک مقدار بهتر از کامپایلر اطلاع داریم:

export const rawData: unknown = 'Hello from API';

// به کامپایلر می‌گوییم این متغیر را string در نظر بگیر:
export const stringLength = (rawData as string).length;

/**
 * ⚠️ هشدار: Type Assertion نوع داده را در رانتایم تبدیل نمی‌کند!
 * فقط یک تعهد به کامپایلر است. پس در استفاده از آن محتاط باشید.
 */

// ----------------------------------------------------------------------------
// ۳. تبدیل به ثابت (Const Assertion: as const)
// ----------------------------------------------------------------------------
// یکی از قدرتمندترین ویژگی‌های تایپ‌اسکریپت برای تبدیل آبجکت‌ها و آرایه‌ها به مقادیر فقط‌خواندنی دقیق:

// بدون as const:
// تایپ roles به صورت string[] است و مقادیر قابل تغییر هستند.
export const rolesNormal = ['admin', 'editor', 'viewer'];
rolesNormal.push('guest'); // تغییر پذیر است

// با as const:
// تایپ rolesConst به صورت readonly ["admin", "editor", "viewer"] در می‌آید!
export const rolesConst = ['admin', 'editor', 'viewer'] as const;
// rolesConst.push('guest'); // ❌ Error: Property 'push' does not exist on type 'readonly ...'

// ساخت نوع از مقادیر آرایه با استفاده از typeof و [number]:
export type Role = typeof rolesConst[number]; // Role = "admin" | "editor" | "viewer"

export const myRole: Role = 'admin'; //  کاملاً امن و تایپ‌شده بر اساس مقادیر آرایه
