export type Lang = "fa" | "en";
export const pair = (fa: string, en: string) => ({ fa, en });
export const profile = {
  name: pair("محمد پورقزل", "Mohammad Pourghezel"),
  brand: "MmDoo",
  handle: "029MP",
  alias: "immdoo",
  github: "https://github.com/029MP",
  site: "https://029mp.github.io",
  role: pair(
    "توسعه‌دهنده بک‌اند و مهندس استقرار",
    "Backend Developer & Deployment Engineer",
  ),
  tagline: pair(
    "فراتر از رابط کاربری، در قلب زیرساخت.",
    "Beyond the interface. Behind the infrastructure.",
  ),
  bio: pair(
    "در هستهٔ فنی تیم یوتا، API طراحی می‌کنم، صف‌های پردازش می‌سازم و سرویس‌ها را روی زیرساخت لینوکس مستقر می‌کنم.",
    "At yutadev, I design APIs, build background queues and deploy services on Linux infrastructure.",
  ),
  about: pair(
    "کار من از مدل داده و قرارداد API شروع می‌شود و تا کانتینر، دامنه و اجرای سرویس در محیط عملیاتی ادامه دارد. در تیم یوتا مسئولیت‌های بک‌اند و استقرار را کنار هم پیش می‌برم.",
    "My work starts with the data model and API contract and continues through containers, domains and production operations. At yutadev I work across both backend engineering and deployment.",
  ),
  education: pair(
    "دانش‌آموز شبکه و نرم‌افزار رایانه، گرایش توسعه وب",
    "Computer Networking & Software student, Web Development track",
  ),
  workflow: pair(
    "برای نمونه‌سازی، تست و بازآرایی از ابزارهای هوش مصنوعی استفاده می‌کنم و تصمیم‌های معماری و بازبینی کد را خودم بر عهده می‌گیرم.",
    "I use AI tools for prototypes, tests and refactoring while retaining responsibility for architecture and code review.",
  ),
  location: pair("تهران، ایران", "Tehran, Iran"),
  resume: null as string | null,
  social: [
    { label: "the.immdoo@gmail.com", url: "mailto:the.immdoo@gmail.com" },
    { label: "@iMmdooo", url: "https://t.me/iMmdooo" },
  ],
};
export const nav = {
  home: pair("خانه", "Home"),
  about: pair("درباره من", "About"),
  expertise: pair("تخصص‌ها", "Expertise"),
  projects: pair("پروژه‌ها", "Projects"),
  lab: pair("آزمایشگاه", "Infra lab"),
  github: pair("گیت‌هاب", "GitHub"),
  contact: pair("تماس", "Contact"),
};
export type Section = keyof typeof nav;
export const skills = [
  [
    pair("مهندسی بک‌اند", "Backend engineering"),
    "Node.js · Express.js · TypeScript · JavaScript · PHP · SQL · REST APIs · Authentication · Middleware",
  ],
  [
    pair("پایگاه داده و صف", "Databases & queues"),
    "PostgreSQL · Prisma ORM · Redis · BullMQ · Cloudflare D1 · Supabase",
  ],
  [
    pair("دواپس و زیرساخت", "DevOps & infrastructure"),
    "Linux · Docker · Docker Compose · Coolify · Cloudflare Pages · Workers · R2 · cPanel · Windows Server IIS · SSH · systemd",
  ],
  [
    pair("شبکه و میزبانی شخصی", "Networking & self-hosting"),
    "Reverse Proxy · DNS · WireGuard · Xray / VLESS · Jellyfin · Network Configuration",
  ],
  [
    pair("فرانت‌اند و وب", "Frontend & web"),
    "React · Tailwind CSS · Three.js · React Three Fiber · HTML · CSS · JavaScript",
  ],
  [
    pair("مهندسی با کمک هوش مصنوعی", "AI-assisted engineering"),
    "Claude Code · Codex · OpenCode · GitHub Copilot · Ollama",
  ],
] as const;
export const nodes = [
  [
    "Node.js",
    pair("اجرای سرویس‌های API با Express", "API services with Express"),
  ],
  [
    "PostgreSQL",
    pair(
      "مدل‌سازی داده‌های رابطه‌ای با Prisma",
      "Relational data modeling with Prisma",
    ),
  ],
  [
    "Redis",
    pair("ذخیره‌سازی موقت و صف کارهای BullMQ", "Caching and BullMQ job queues"),
  ],
  [
    "Docker",
    pair("بسته‌بندی و استقرار سرویس‌ها", "Packaging and deploying services"),
  ],
  [
    "Linux",
    pair("مدیریت سرویس‌های عملیاتی", "Production service administration"),
  ],
  [
    "Cloudflare",
    pair(
      "اجرای توابع لبه و ذخیره‌سازی رسانه",
      "Edge functions and media storage",
    ),
  ],
] as const;
export const projects = [
  {
    slug: "banmc",
    name: pair("شبکه BanMC", "BanMC Network"),
    label: "BanMC",
    inProgress: pair(
      "در حال ساخت پلاگین اختصاصی برای اتصال شبکهٔ بازی BanMC به بک‌اند سایت آن هستم.",
      "I’m building a custom plugin to connect the BanMC game network to its website backend.",
    ),
    category: pair(
      "زیرساخت · لینوکس · شبکه",
      "Infrastructure · Linux · Networking",
    ),
    stack: "Linux · Velocity · Paper · Purpur · Custom Auth",
    summary: pair(
      "راه‌اندازی و پیکربندی شبکهٔ چندسروری ماینکرفت BanMC، از پراکسی و ورود بازیکن تا سرورهای بازی.",
      "Configured BanMC’s multi-server Minecraft infrastructure, from proxy routing and player login to game servers.",
    ),
    challenge: pair(
      "ثبت‌نام و ورود بازیکن باید پیش از هدایت او به سرور بازی انجام شود.",
      "Players need to register and authenticate before reaching a game server.",
    ),
    role: pair(
      "مسیرهای Velocity و سرورهای Paper و Purpur را پیکربندی کردم و سامانهٔ اختصاصی ثبت‌نام و ورود را طراحی کردم. راهنمای فارسی دستورهای ثبت‌نام و ورود بازیکنان را هم آماده کردم.",
      "I configured Velocity routing and Paper/Purpur servers, designed the custom registration and login system, and prepared the Persian player onboarding guide.",
    ),
    architecture: pair(
      "Velocity نقطهٔ ورود شبکه است. سامانهٔ اختصاصی احراز هویت، ثبت‌نام و ورود را پیش از هدایت بازیکن به سرور بازی انجام می‌دهد. پس از ورود، Velocity بازیکن را به سرور بازی هدایت می‌کند.",
      "Velocity is the network entry point. The custom authentication system handles registration and login before Velocity routes the player to a game server.",
    ),
  },
  {
    slug: "mahdilambo",
    name: pair("فروشگاه مهدی لمبو", "MahdiLambo Store"),
    label: "MahdiLambo",
    website: "https://mahdilambo.ir/",
    category: pair("بک‌اند · پایگاه داده", "Backend · Database"),
    stack: "PHP · SQL · cPanel",
    summary: pair(
      "اصلاح بک‌اند فروشگاه و اضافه‌کردن ثبت محصول و گزارش فروش به پنل مدیریت.",
      "Backend improvements for MahdiLambo, including product creation and sales reporting in the admin panel.",
    ),
    challenge: pair(
      "قابلیت‌های مدیریت محصول و گزارش فروش باید با ساختار PHP و دیتابیس موجود فروشگاه هماهنگ می‌شدند.",
      "The new admin features had to fit the existing PHP and database structure.",
    ),
    role: pair(
      "بک‌اند موجود را اصلاح کردم و قابلیت‌های افزودن محصول و گزارش فروش را به پنل مدیریت متصل کردم.",
      "I updated the existing backend and connected product creation and sales reports to the admin panel.",
    ),
    architecture: pair(
      "پنل مدیریت از بک‌اند PHP برای ثبت محصولات و خواندن داده‌های فروش از دیتابیس SQL استفاده می‌کند.",
      "The admin panel uses the PHP backend to create products and read sales data from the SQL database.",
    ),
  },
  {
    slug: "tavalodto",
    name: pair("تولدتو", "TavalodTO"),
    label: "TavalodTO",
    category: pair(
      "بک‌اند · فول‌استک · دواپس",
      "Backend · Full-stack · DevOps",
    ),
    stack:
      "Node.js · Express · TypeScript · PostgreSQL · Prisma · Redis · BullMQ · React · Docker",
    summary: pair(
      "یادآور تولد، پیشنهاد هدیه و کمپین‌های فروشگاهی با یک صف پردازش مستقل.",
      "Birthday reminders, gift recommendations, merchant campaigns and referrals backed by a job queue.",
    ),
    challenge: pair(
      "درخواست کاربر و زمان ارسال یادآوری دو چرخهٔ متفاوت دارند.",
      "User requests and scheduled reminders follow different timelines.",
    ),
    role: pair(
      "بک‌اند PERN را طراحی کردم، کارگرهای زمان‌بندی‌شده را با BullMQ ساختم و استقرار کانتینری را بر عهده گرفتم.",
      "I designed the PERN backend, implemented scheduled BullMQ workers and managed container deployment.",
    ),
    architecture: pair(
      "Express و Prisma داده‌های اصلی را در PostgreSQL نگه می‌دارند. Redis صف BullMQ را برای کارگرهای یادآوری پشتیبانی می‌کند.",
      "Express and Prisma persist application data in PostgreSQL. Redis backs the BullMQ queues consumed by reminder workers.",
    ),
  },
];
export type Project = (typeof projects)[number];
export const casePath = (lang: Lang, slug: string) =>
  "/" + lang + "/projects/" + slug + "/";
