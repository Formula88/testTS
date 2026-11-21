import { useState } from 'react';

interface TopicItem {
  id: string;
  title: string;
  filePath: string;
  description: string;
  keyPoints: string[];
  codePreview: string;
}

interface ModuleItem {
  id: string;
  title: string;
  number: string;
  topics: TopicItem[];
}

const modulesData: ModuleItem[] = [
  {
    id: 'm1',
    number: '۰۱',
    title: 'انواع اولیه و استنتاج نوع (Primitives & Inference)',
    topics: [
      {
        id: 't1-1',
        title: 'انواع اولیه، any ،unknown و never',
        filePath: 'src/lessons/01-basics-and-primitives/01-primitives.ts',
        description: 'بررسی string, number, boolean, bigint و مقایسه حیاتی any در برابر unknown و کاربرد never',
        keyPoints: [
          'استنتاج نوع (Type Inference) چیست و چه زمانی نیاز به تعیین صریح نوع داریم',
          'چرا نباید از any استفاده کرد و چرا unknown جایگزین امن آن است',
          'نوع never چه زمانی رخ می‌دهد (توابعی که همیشه ارور پرتاب می‌کنند)',
        ],
        codePreview: `const userName: string = 'Ali';
const safeUnknown: unknown = 'Hello TS';

if (typeof safeUnknown === 'string') {
  console.log(safeUnknown.toUpperCase());
}`,
      },
      {
        id: 't1-2',
        title: 'انواع لیتِرال و قدرتمندی as const',
        filePath: 'src/lessons/01-basics-and-primitives/02-literal-and-assertions.ts',
        description: 'محدود کردن مقادیر به لیتِرال‌های معین و تبدیل آرایه/آبجکت به مقادیر فقط‌خواندنی دقیق با as const',
        keyPoints: [
          'Literal Types: مقادیر متنی یا عددی خاص به عنوان نوع',
          'Type Assertion (as) و تفاوت آن با تبدیل نوع در رانتایم',
          'قدرت as const در استخراج انواع امن و دقیق',
        ],
        codePreview: `export const roles = ['admin', 'editor', 'viewer'] as const;
export type Role = typeof roles[number]; // "admin" | "editor" | "viewer"`,
      },
    ],
  },
  {
    id: 'm2',
    number: '۰۲',
    title: 'انواع پیچیده (Arrays, Tuples, Objects & Enums)',
    topics: [
      {
        id: 't2-1',
        title: 'آرایه‌ها و تاپل‌های برچسب‌دار (Tuples)',
        filePath: 'src/lessons/02-complex-types/01-arrays-and-tuples.ts',
        description: 'آرایه‌های چندگانه، readonly arrays و تاپل‌ها با نام‌گذاری فیلدها و المان‌های اختیاری',
        keyPoints: [
          'تفاوت آرایه نامحدود با تاپل با اندازه و ترتیب مشخص',
          'تاپل‌های برچسب‌دار: [latitude: number, longitude: number]',
          'استفاده از Rest در تاپل‌ها: [title: string, ...scores: number[]]',
        ],
        codePreview: `type GeoCoordinate = [latitude: number, longitude: number];
const tehranCoord: GeoCoordinate = [35.6892, 51.3890];`,
      },
      {
        id: 't2-2',
        title: 'آبجکت‌ها، فیلدهای اختیاری و Record',
        filePath: 'src/lessons/02-complex-types/02-objects.ts',
        description: 'تعریف ساختار اشیاء، فیلدهای اختیاری (?)، فیلدهای readonly و ایندکس سیگنیچر',
        keyPoints: [
          'فیلدهای اختیاری و فیلدهای غیرقابل ویرایش (readonly)',
          'تودرتو کردن آبجکت‌ها',
          'استفاده از Record<K, V> به جای ایندکس سیگنیچر دستی',
        ],
        codePreview: `type UserProfile = {
  id: number;
  fullName: string;
  bio?: string;
  readonly nationalCode: string;
};`,
      },
      {
        id: 't2-3',
        title: 'جایگزینی مدرن برای Enum با as const',
        filePath: 'src/lessons/02-complex-types/03-enums-vs-union.ts',
        description: 'بررسی چرایی منسوخ شدن Enum در تایپ‌اسکریپت مدرن (erasableSyntaxOnly) و جایگزینی با as const',
        keyPoints: [
          'چرا enum در TS مدرن توصیه نمی‌شود (تولید کد در رانتایم)',
          'ساخت شیء به همراه as const و استخراج خودکار Union Type',
          'سازگاری ۱۰۰٪ با رشته‌های ساده بدون نیاز به ایمپورت شیء اضافه',
        ],
        codePreview: `const OrderStatus = {
  Pending: 'PENDING',
  Delivered: 'DELIVERED',
} as const;

type OrderStatusType = typeof OrderStatus[keyof typeof OrderStatus];`,
      },
    ],
  },
  {
    id: 'm3',
    number: '۰۳',
    title: 'توابع و اورلودینگ (Functions & Overloads)',
    topics: [
      {
        id: 't3-1',
        title: 'تایپ‌گذاری ورودی‌ها، خروجی و کال‌بک‌ها',
        filePath: 'src/lessons/03-functions/01-function-basics.ts',
        description: 'تایپ پارامترها، پیش‌فرض‌ها، پارامترهای اختیاری، Rest و توابع به عنوان متغیر',
        keyPoints: [
          'تفاوت خروجی void با سایر انواع',
          'پارامترهای پیش‌فرض و اختیاری',
          'تعریف تایپ امضای توابع (MathOperation)',
        ],
        codePreview: `type MathOperation = (x: number, y: number) => number;
const multiply: MathOperation = (x, y) => x * y;`,
      },
      {
        id: 't3-2',
        title: 'اورلودینگ توابع (Function Overloads)',
        filePath: 'src/lessons/03-functions/02-function-overloads.ts',
        description: 'تعریف چندین حالت ورودی/خروجی معتبر برای یک تابع واحد با رفتار هوشمند ادیتور',
        keyPoints: [
          'تعریف امضاهای مختلف بر اساس نوع ورودی',
          'پیاده‌سازی یکپارچه در بدنه اصلی تابع',
          'تشخیص قطعی نوع خروجی بدون نیاز به Type Assertion در فراخوانی',
        ],
        codePreview: `function parseInput(value: string): string[];
function parseInput(value: number): number[];
function parseInput(value: string | number) { /* ... */ }`,
      },
    ],
  },
  {
    id: 'm4',
    number: '۰۴',
    title: 'مقایسه اینترفیس و تایپ (Interfaces vs Types)',
    topics: [
      {
        id: 't4-1',
        title: 'تفاوت‌های Type Alias و Interface و Declaration Merging',
        filePath: 'src/lessons/04-interfaces-vs-types/01-interfaces-vs-types.ts',
        description: 'بررسی تفاوت ساختاری type و interface، نحوه ارث‌بری و قابلیت ادغام خودکار تعاریف',
        keyPoints: [
          'امکان تعریف یونیون و تاپل تنها با type',
          'قابلیت Declaration Merging منحصر به فرد در interface',
          'راهنمای Best Practice برای انتخاب بین این دو',
        ],
        codePreview: `interface CartItem { id: string; }
interface CartItem { quantity: number; } // ادغام خودکار فیلدها`,
      },
    ],
  },
  {
    id: 'm5',
    number: '۰۵',
    title: 'باریک‌سازی و اتحادیه‌های برچسب‌دار (Narrowing & Discriminated Unions)',
    topics: [
      {
        id: 't5-1',
        title: 'تکنیک‌های باریک‌سازی (Narrowing) و Type Guard سفارشی',
        filePath: 'src/lessons/05-unions-and-narrowing/01-unions-and-narrowing.ts',
        description: 'باریک‌سازی امن انواع با typeof, in, instanceof و تعریف گارد سفارشی با کلمه کلیدی is',
        keyPoints: [
          'تشخیص فیلد در آبجکت با عملگر in',
          'ساخت توابع تشخیص نوع سفارشی با کلمه کلیدی is (Type Predicate)',
        ],
        codePreview: `function isCar(v: Car | Boat): v is Car {
  return (v as Car).drive !== undefined;
}`,
      },
      {
        id: 't5-2',
        title: 'الگوی Discriminated Unions و بررسی جامع با never',
        filePath: 'src/lessons/05-unions-and-narrowing/02-discriminated-unions.ts',
        description: 'مدیریت حرفه‌ای وضعیت‌های API (Idle, Loading, Success, Error) با تضمین کامپایلر',
        keyPoints: [
          'داشتن فیلد کلیدی مشترک متنی (مانند status)',
          'استفاده از switch-case برای تفکیک هوشمند فیلدها',
          'استفاده از never در default برای جلوگیری از جا افتادن هر حالتی',
        ],
        codePreview: `type FetchState =
  | { status: 'loading' }
  | { status: 'success'; data: any[] }
  | { status: 'error'; errorMessage: string };`,
      },
    ],
  },
  {
    id: 'm6',
    number: '۰۶',
    title: 'جنریک‌ها (Generics & Constraints)',
    topics: [
      {
        id: 't6-1',
        title: 'اصول جنریک‌ها و پاسخ‌های استاندارد API',
        filePath: 'src/lessons/06-generics/01-generic-basics.ts',
        description: 'قابلیت استفاده مجدد از کد بدون از دست رفتن نوع، و ساخت مدل استاندارد ApiResponse<T>',
        keyPoints: [
          'تفاوت T با any در حفظ هوشمندی نوع بازگشتی',
          'جنریک‌های چندگانه <T, U>',
          'طراحی ساختار پاسخ‌های سرور با ApiResponse<TData>',
        ],
        codePreview: `interface ApiResponse<TData> {
  statusCode: number;
  data: TData;
  success: boolean;
}`,
      },
      {
        id: 't6-2',
        title: 'محدودیت‌های جنریک با extends و عملگر keyof',
        filePath: 'src/lessons/06-generics/02-generic-constraints.ts',
        description: 'محدود کردن انواع پذیرفته‌شده و استخراج امن کلیدهای آبجکت‌ها',
        keyPoints: [
          'اعمال شرط با <T extends HasLength>',
          'خواندن امن فیلدهای اشیاء با <T, K extends keyof T>',
          'مقادیر پیش‌فرض برای جنریک‌ها',
        ],
        codePreview: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}`,
      },
    ],
  },
  {
    id: 'm7',
    number: '۰۷',
    title: 'انواع کمکی پیش‌ساخته (Utility Types)',
    topics: [
      {
        id: 't7-1',
        title: 'تایپ‌های Partial, Required, Pick, Omit و ReturnType',
        filePath: 'src/lessons/07-utility-types/01-utility-types.ts',
        description: 'تغییر شکل انواع موجود بدون کد تکراری برای DTOهای ایجاد، آپدیت و نمایش خلاصه',
        keyPoints: [
          'Partial برای متدهای Update / Patch',
          'Omit و Pick برای جداسازی فیلدها در فرم‌ها و کارت‌ها',
          'استخراج نوع خروجی تابع با ReturnType<typeof fn>',
        ],
        codePreview: `type UpdateUserDto = Partial<User>;
type CreateUserDto = Omit<User, 'id'>;
type UserPreview = Pick<User, 'id' | 'name'>;`,
      },
    ],
  },
  {
    id: 'm8',
    number: '۰۸',
    title: 'تایپ‌اسکریپت در ری‌اکت (React + TypeScript)',
    topics: [
      {
        id: 't8-1',
        title: 'تایپ Props، رویدادها، useState و useRef',
        filePath: 'src/lessons/08-react-and-typescript/01-react-patterns.tsx',
        description: 'الگوهای ضروری برای تایپ‌گذاری کامپوننت‌های ری‌اکت، هندلرهای Form و Mouse، و هوک‌ها',
        keyPoints: [
          'تایپ‌گذاری Props با اینترفیس و فیلد children: React.ReactNode',
          'تایپ‌گذاری useState<T | null>(null)',
          'تایپ‌گذاری دقیق رویدادهای FormEvent و ChangeEvent و useRef',
        ],
        codePreview: `interface ButtonProps {
  label: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
}`,
      },
    ],
  },
];

export function App() {
  const [selectedTopic, setSelectedTopic] = useState<TopicItem>(
    modulesData[0].topics[0],
  );

  return (
    <div className="learning-container" dir="rtl">
      <header className="header">
        <div className="badge">دوره جامع کدنویسی</div>
        <h1>آموزش گام‌به‌گام و ساختاریافته تایپ‌اسکریپت</h1>
        <p>
          تمام فایل‌ها در پوشه <code>src/lessons/</code> با توضیحات فارسی عمیق، مثال‌های عملی و مقایسه حالت‌های مختلف کدنویسی شده‌اند.
        </p>
      </header>

      <main className="layout">
        {/* منوی فصل‌ها */}
        <aside className="sidebar">
          <h3>فهرست فصل‌ها و مباحث</h3>
          <div className="module-list">
            {modulesData.map((module) => (
              <div key={module.id} className="module-group">
                <div className="module-title">
                  <span className="module-number">{module.number}</span>
                  <span>{module.title}</span>
                </div>
                <div className="topics-list">
                  {module.topics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      className={`topic-btn ${selectedTopic.id === topic.id ? 'active' : ''}`}
                      onClick={() => setSelectedTopic(topic)}
                    >
                      {topic.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* محتوای مبحث انتخاب شده */}
        <section className="content-area">
          <div className="content-card">
            <div className="file-tag">
              مسیر فایل منبع در پروژه: <code>{selectedTopic.filePath}</code>
            </div>
            <h2>{selectedTopic.title}</h2>
            <p className="description">{selectedTopic.description}</p>

            <div className="keypoints-box">
              <h4>نکات کلیدی این بخش:</h4>
              <ul>
                {selectedTopic.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="code-box">
              <div className="code-header">نمونه کد کوتاه (برای مشاهده فایل کامل به مسیر بالا بروید):</div>
              <pre>
                <code>{selectedTopic.codePreview}</code>
              </pre>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
