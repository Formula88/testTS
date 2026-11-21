/**
 * ============================================================================
 * فصل ۵، بخش ۲: الگوی اتحادیه‌های برچسب‌دار (Discriminated Unions)
 * ============================================================================
 * 
 * این الگو مهم‌ترین و حرفه‌ای‌ترین الگوی طراحی در تایپ‌اسکریپت و ری‌اکت است.
 * یک فیلد مشترک متنی (مثلاً status یا type) در تمام حالت‌ها وجود دارد
 * که به تایپ‌اسکریپت امکان می‌دهد نوع داده دقیق هر وضعیت را تشخیص دهد.
 */

// ----------------------------------------------------------------------------
// تعریف وضعیت‌های یک درخواست شبکه (API State Pattern):
// ----------------------------------------------------------------------------

export type FetchIdle = {
  status: 'idle';
};

export type FetchLoading = {
  status: 'loading';
};

export type FetchSuccess = {
  status: 'success';
  data: { id: number; title: string }[];
  receivedAt: Date;
};

export type FetchError = {
  status: 'error';
  errorMessage: string;
  statusCode: number;
};

// اجتماع همه حالت‌ها:
export type FetchState =
  | FetchIdle
  | FetchLoading
  | FetchSuccess
  | FetchError;

// ----------------------------------------------------------------------------
// تابع مدیریت وضعیت با بررسی جامع (Exhaustive Check):
// ----------------------------------------------------------------------------

export function renderApiResponse(state: FetchState): string {
  switch (state.status) {
    case 'idle':
      return 'هنوز درخواستی ارسال نشده است.';

    case 'loading':
      return 'در حال بارگذاری اطلاعات...';

    case 'success':
      // درون این case، فیلد data و receivedAt کاملاً در دسترس هستند:
      return `موفقیت‌آمیز: ${state.data.length} رکورد دریافت شد.`;

    case 'error':
      // درون این case، فیلد errorMessage و statusCode کاملاً در دسترس هستند:
      return `خطا (${state.statusCode}): ${state.errorMessage}`;

    default: {
      // 💡 تکنیک Exhaustive Check با never:
      // اگر در آینده یک وضعیت جدید اضافه کنیم و یادمان برود در این switch کیس آن را بگذاریم،
      // تایپ‌اسکریپت بلافاصله همین‌جا خطای کامپایل می‌دهد!
      const _exhaustiveCheck: never = state;
      return _exhaustiveCheck;
    }
  }
}
