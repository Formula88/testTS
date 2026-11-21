/**
 * ============================================================================
 * فصل ۲، بخش ۲: کار با آبجکت‌ها (Object Types)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// ۱. ساختار اولیه آبجکت‌ها
// ----------------------------------------------------------------------------

export type UserProfile = {
  id: number;
  fullName: string;
  // فیلد اختیاری (Optional) با علامت سوال:
  bio?: string;
  // فیلد غیرقابل ویرایش (Readonly):
  readonly nationalCode: string;
  // آبجکت تودرتو (Nested Object):
  address: {
    city: string;
    street: string;
    postalCode?: string;
  };
};

export const sampleUser: UserProfile = {
  id: 1,
  fullName: 'Ali Rezaei',
  // bio چون اختیاری است می‌توانیم نگذاریم
  nationalCode: '0012345678',
  address: {
    city: 'Tehran',
    street: 'Valiasr St',
  },
};

// ویرایش فیلد عادی:
sampleUser.fullName = 'Ali R.'; //  مجاز است

// ❌ خطای کامپایلر برای فیلد readonly:
// sampleUser.nationalCode = '9999999999'; // Error: Cannot assign to 'nationalCode' because it is a read-only property.

// ----------------------------------------------------------------------------
// ۲. ایندکس سیگنیچر (Index Signature) و Record
// ----------------------------------------------------------------------------
// اگر نام دقیق کلیدها را از قبل نمی‌دانیم ولی می‌دانیم همه کلیدها رشته و مقادیر عدد هستند:

// حالت اول: با ایندکس سیگنیچر
export type ProductStock = {
  [productName: string]: number;
};

export const inventory: ProductStock = {
  laptop: 15,
  phone: 40,
  mouse: 120,
};

// حالت دوم: با استفاده از نوع پیش‌ساخته Record<K, V> (روش استانداردتر و تمیزتر)
export type UserRolesMap = Record<string, 'admin' | 'editor' | 'viewer'>;

export const teamPermissions: UserRolesMap = {
  ali: 'admin',
  sara: 'editor',
  mohsen: 'viewer',
};
