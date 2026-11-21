/**
 * ============================================================================
 * فصل ۲، بخش ۳: مقایسه Enum با جایگزین مدرن (as const Objects)
 * ============================================================================
 * 
 * 💡 نکته فوق‌العاده مهم در تایپ‌اسکریپت مدرن (TypeScript 5.8+ و حالت erasableSyntaxOnly):
 * ویژگی‌هایی مثل enum کد رانتایم تولید می‌کنند که صرفاً پاک‌شدنی (Erasable) نیستند.
 * به همین دلیل در تنظیمات جدید (و ابزارهایی مثل Node native TS execution)،
 * استفاده از enum منسوخ یا غیرمجاز اعلام می‌شود و الگوهای زیر جایگزین آن هستند.
 */

// ----------------------------------------------------------------------------
// ۱. روش مدرن و استاندارد: آبجکت‌های ثابت با as const
// ----------------------------------------------------------------------------

export const OrderStatus = {
  Pending: 'PENDING',
  Processing: 'PROCESSING',
  Shipped: 'SHIPPED',
  Delivered: 'DELIVERED',
  Cancelled: 'CANCELLED',
} as const;

// استخراج خودکار Union Type از روی مقادیر آبجکت:
// خروجی: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED"
export type OrderStatusType = (typeof OrderStatus)[keyof typeof OrderStatus];

// ----------------------------------------------------------------------------
// ۲. استخراج کلیدها (Keys)
// ----------------------------------------------------------------------------
// خروجی: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled"
export type OrderStatusKey = keyof typeof OrderStatus;

// ----------------------------------------------------------------------------
// ۳. نحوه استفاده در توابع
// ----------------------------------------------------------------------------

export function handleOrder(status: OrderStatusType): string {
  if (status === OrderStatus.Delivered) {
    return 'محصول با موفقیت تحویل داده شده است.';
  }

  if (status === OrderStatus.Cancelled) {
    return 'سفارش لغو شده است.';
  }

  return `وضعیت فعلی سفارش: ${status}`;
}

// فراخوانی با کلید آبجکت:
export const result1 = handleOrder(OrderStatus.Delivered);

// فراخوانی با مقدار متنی مستقیم (کاملاً معتبر و تایپ‌شده):
export const result2 = handleOrder('SHIPPED');
