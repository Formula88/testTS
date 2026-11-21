/**
 * ============================================================================
 * فصل ۵، بخش ۱: یونیون‌ها و تکنیک‌های باریک‌سازی نوع (Type Narrowing)
 * ============================================================================
 * 
 * وقتی یک متغیر دارای چند نوع احتمالی است (مثلاً string | number)،
 * قبل از استفاده از متدهای خاص آن نوع، باید نوع آن را «باریک» (Narrow) کنیم.
 */

// ----------------------------------------------------------------------------
// ۱. باریک‌سازی با عملگر typeof
// ----------------------------------------------------------------------------

export function formatPrice(price: string | number): string {
  if (typeof price === 'number') {
    // داخل این بلاک، تایپ‌اسکریپت مطمئن است که price یک number است:
    return `$${price.toFixed(2)}`;
  }
  // بیرون شرط یا در else، تایپ‌اسکریپت می‌فهمد که price قطعا string است:
  return `$${parseFloat(price).toFixed(2)}`;
}

// ----------------------------------------------------------------------------
// ۲. باریک‌سازی با عملگر in (برای بررسی کلید در آبجکت‌ها)
// ----------------------------------------------------------------------------

export type AdminUser = { role: 'admin'; privileges: string[] };
export type CustomerUser = { role: 'customer'; balance: number };

export function showUserInfo(user: AdminUser | CustomerUser): string {
  if ('privileges' in user) {
    // تایپ‌اسکریپت تشخیص می‌دهد که user از نوع AdminUser است:
    return `ادمین با دسترسی‌های: ${user.privileges.join(', ')}`;
  }
  // تایپ‌اسکریپت تشخیص می‌دهد که user از نوع CustomerUser است:
  return `مشتری با موجودی: ${user.balance} تومان`;
}

// ----------------------------------------------------------------------------
// ۳. گارد نوع سفارشی (Custom Type Guard با استفاده از is)
// ----------------------------------------------------------------------------
// گاهی شرط تشخیص نوع پیچیده‌تر است و آن را درون یک تابع مجزا می‌نویسیم:

export type Car = { drive: () => void; wheels: number };
export type Boat = { sail: () => void; propellor: boolean };

// مقدار خروجی این تابع vehicle is Car است:
export function isCar(vehicle: Car | Boat): vehicle is Car {
  return (vehicle as Car).drive !== undefined;
}

export function operateVehicle(vehicle: Car | Boat) {
  if (isCar(vehicle)) {
    // تایپ‌اسکریپت می‌داند که vehicle حتماً Car است:
    vehicle.drive();
  } else {
    // تایپ‌اسکریپت می‌داند که vehicle حتماً Boat است:
    vehicle.sail();
  }
}
