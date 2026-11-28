import { pair } from "./content";
const n = (label: string, fa: string, en: string) => ({
  label,
  info: pair(fa, en),
});
const client = n(
  "Client",
  "درخواست را از مرورگر ارسال می‌کند.",
  "Sends a request from the browser.",
);
export const labs = [
  {
    name: pair("بک‌اند و صف", "Backend & queue"),
    nodes: [
      client,
      n(
        "REST API",
        "درخواست را اعتبارسنجی می‌کند و کار زمان‌بر را در صف می‌گذارد.",
        "Validates the request and enqueues deferred work.",
      ),
      n(
        "PostgreSQL",
        "رکوردهای دائمی برنامه را نگه می‌دارد.",
        "Persists relational application records.",
      ),
      n(
        "Redis / BullMQ",
        "کار را در صف Redis نگه می‌دارد تا کارگر آن را دریافت کند.",
        "Keeps jobs in a Redis-backed queue until a worker consumes them.",
      ),
      n(
        "Worker",
        "کار زمان‌بندی‌شده را خارج از چرخهٔ پاسخ HTTP اجرا می‌کند.",
        "Executes scheduled jobs outside the HTTP response cycle.",
      ),
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
    ],
    pos: [
      [65, 100],
      [209, 100],
      [380, 48],
      [380, 152],
      [540, 152],
    ],
  },
  {
    name: pair("استقرار کانتینری", "Containers"),
    nodes: [
      n(
        "Internet",
        "درخواست دامنه به لبهٔ شبکه می‌رسد.",
        "A domain request arrives at the network edge.",
      ),
      n(
        "Reverse proxy",
        "ترافیک را به سرویس مناسب هدایت می‌کند.",
        "Routes incoming traffic to the correct service.",
      ),
      n(
        "Containers",
        "برنامه در کانتینرهای ایزوله اجرا می‌شود.",
        "Runs the application in isolated containers.",
      ),
      n(
        "Database",
        "دادهٔ ماندگار را برای سرویس نگه می‌دارد.",
        "Holds durable data for the service.",
      ),
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    pos: [
      [65, 100],
      [222, 100],
      [379, 100],
      [536, 100],
    ],
  },
  {
    name: pair("لبهٔ کلادفلر", "Cloudflare edge"),
    nodes: [
      client,
      n(
        "Pages",
        "درخواست مسیر استاتیک یا تابع را دریافت می‌کند.",
        "Receives requests to static routes and function routes.",
      ),
      n(
        "Functions",
        "مسیرهای پویا به تابع اجراشده در لبه می‌رسند.",
        "Dynamic routes execute in an edge function.",
      ),
      n(
        "D1",
        "رکوردهای SQL برنامه را نگه می‌دارد.",
        "Stores structured SQL records.",
      ),
      n(
        "R2",
        "فایل‌های رسانه‌ای را به شکل شیء نگه می‌دارد.",
        "Stores media as objects.",
      ),
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
    pos: [
      [65, 100],
      [213, 100],
      [364, 100],
      [536, 48],
      [536, 152],
    ],
  },
  {
    name: pair("شبکهٔ بازی", "Game network"),
    nodes: [
      n(
        "Players",
        "بازیکن به ورودی عمومی شبکه متصل می‌شود.",
        "Players connect to the public entry point.",
      ),
      n(
        "Velocity",
        "پراکسی مسیر ورود و سرور مقصد را مدیریت می‌کند.",
        "The proxy manages entry and backend routing.",
      ),
      n(
        "Custom Auth",
        "سامانه‌ای که برای BanMC طراحی کردم ثبت‌نام و ورود بازیکن را مدیریت می‌کند.",
        "I designed BanMC’s custom registration and login system.",
      ),
      n(
        "Game servers",
        "پس از ورود، نشست به Paper یا Purpur می‌رسد.",
        "Authenticated sessions reach Paper or Purpur.",
      ),
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    pos: [
      [65, 100],
      [222, 100],
      [379, 100],
      [536, 100],
    ],
  },
  {
    name: pair(
      "اتصال بازی به سایت (در حال توسعه)",
      "Game-to-web link (in development)",
    ),
    nodes: [
      n(
        "Game network",
        "شبکهٔ بازی BanMC مبدا این اتصال است.",
        "The BanMC game network is the source of this integration.",
      ),
      n(
        "Custom plugin",
        "پلاگین اختصاصی اتصال به بک‌اند سایت در حال توسعه است.",
        "The custom plugin connecting the game network to the website backend is in development.",
      ),
      n(
        "Web backend",
        "بک‌اند سایت مقصد اتصال است.",
        "The website backend is the target of the integration.",
      ),
    ],
    edges: [
      [0, 1],
      [1, 2],
    ],
    pos: [
      [85, 100],
      [302, 100],
      [520, 100],
    ],
  },
];
