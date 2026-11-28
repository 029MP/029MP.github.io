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
  social: [] as { label: string; url: string }[],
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
  {
    slug: "moon-star",
    name: pair("ماه من و ستاره تو", "My Moon & Your Star"),
    label: "My Moon & Your Star",
    category: pair(
      "فول‌استک · بدون سرور · سه‌بعدی",
      "Full-stack · Serverless · 3D",
    ),
    stack:
      "React · React Three Fiber · Three.js · TypeScript · Tailwind CSS · Cloudflare Pages · D1 · R2",
    summary: pair(
      "صورت فلکی تعاملی برای روایت خاطره‌ها و مرور عکس‌ها در یک آسمان سه‌بعدی.",
      "An interactive constellation for exploring memories, stories and photo galleries in 3D.",
    ),
    challenge: pair(
      "صحنهٔ سه‌بعدی به متن و عکس نیاز دارد و این دو نوع داده شیوهٔ نگهداری متفاوتی دارند.",
      "The 3D scene needs both structured stories and binary media, with different storage requirements.",
    ),
    role: pair(
      "صحنهٔ تعاملی را با React Three Fiber ساختم و ذخیره‌سازی داده و رسانه را روی Cloudflare پیاده کردم.",
      "I built the React Three Fiber scene and implemented data and media storage on Cloudflare.",
    ),
    architecture: pair(
      "Pages رابط وب را ارائه می‌کند. D1 داده‌های ساختاریافته و R2 فایل‌های رسانه را نگه می‌دارد.",
      "Pages serves the web experience. D1 stores structured records and R2 holds the media objects.",
    ),
  },
  {
    slug: "banmc",
    name: pair("شبکه BanMC", "BanMC Network"),
    label: "BanMC",
    category: pair(
      "زیرساخت · لینوکس · شبکه",
      "Infrastructure · Linux · Networking",
    ),
    stack: "Linux · Velocity · Paper · Purpur · LimboAuth · LimboAPI",
    summary: pair(
      "زیرساخت چندسروری ماینکرفت برای بازیکنان Java و Bedrock.",
      "Multi-server Minecraft infrastructure for Java and Bedrock players.",
    ),
    challenge: pair(
      "احراز هویت و فیلتر ربات باید پیش از ورود به سرور بازی انجام شود.",
      "Players need pre-login authentication and bot filtering before reaching a game server.",
    ),
    role: pair(
      "مسیرهای Velocity، سرورهای Paper و Purpur و لایهٔ ورود سبک را پیکربندی کردم.",
      "I configured Velocity routing, tuned Paper and Purpur servers and implemented the pre-login layer.",
    ),
    architecture: pair(
      "Velocity بازیکن را از لایهٔ LimboAuth و LimboAPI به سرور بازی هدایت می‌کند.",
      "Velocity routes players through the LimboAuth and LimboAPI layer to the game servers.",
    ),
  },
  {
    slug: "jalali-analytics",
    name: pair("API تحلیل فروش جلالی", "Jalali Sales Analytics API"),
    label: "Jalali Analytics",
    category: pair("بک‌اند · پایگاه داده", "Backend · Database"),
    stack: "PHP · SQL · REST API · Linux · cPanel",
    summary: pair(
      "گزارش فروش ماهانه و اتصال داده‌های فروشگاه به بازارگاه.",
      "Monthly sales reporting and marketplace feed integration for e-commerce.",
    ),
    challenge: pair(
      "فروش هر ماه باید با مرزهای ماه در تقویم جلالی جمع‌بندی شود.",
      "Monthly totals must respect Solar Hijri calendar boundaries.",
    ),
    role: pair(
      "اندپوینت‌های PHP و SQL را توسعه دادم و اتصال فید بازارگاه و استقرار را انجام دادم.",
      "I developed PHP and SQL endpoints and handled marketplace feeds and production deployment.",
    ),
    architecture: pair(
      "اندپوینت REST، نتایج تجمیع SQL را برای نمودار فروش ماهانه ارائه می‌دهد.",
      "The REST endpoint serves SQL aggregates to monthly sales charts.",
    ),
  },
  {
    slug: "yuta-deployments",
    name: pair(
      "فروشگاه یوتا و استقرار مشتریان",
      "Yuta Store & Client Deployments",
    ),
    label: "Yuta Store",
    category: pair("استقرار · بک‌اند", "Deployment · Backend"),
    stack: "Linux VPS · Docker · Coolify · Cloudflare · Node.js",
    summary: pair(
      "راه‌اندازی زیرساخت عملیاتی فروشگاه‌ها از دامنه تا درگاه پرداخت.",
      "Storefront infrastructure, from verified domains to payment gateway integrations.",
    ),
    challenge: pair(
      "دامنه، محیط اجرای برنامه و الزامات پرداخت باید در زمان انتشار هماهنگ باشند.",
      "Domains, runtime environments and payment integrations must line up at launch.",
    ),
    role: pair(
      "استقرار روی VPS را تنظیم کردم و اتصال درگاه پرداخت ایرانی و اینماد را پیاده کردم.",
      "I configured VPS deployments and integrated Iranian payment gateways and eNamad trust seals.",
    ),
    architecture: pair(
      "Cloudflare مدیریت لبه و دامنه را پوشش می‌دهد و Coolify اجرای کانتینرها روی لینوکس را مدیریت می‌کند.",
      "Cloudflare handles domains and the edge, with Coolify managing container deployments on Linux.",
    ),
  },
];
export type Project = (typeof projects)[number];
export const casePath = (lang: Lang, slug: string) =>
  "/" + lang + "/projects/" + slug + "/";
