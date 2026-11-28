import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight,
  ArrowDown,
  Terminal as TerminalIcon,
  Command,
  Layers3,
  MapPin,
  Network as Net,
  Braces,
  Server,
  Database,
  Mail,
  Send,
  Monitor,
  BrainCircuit,
  Plus,
  Menu,
  X,
  Github,
  Languages,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import {
  profile,
  projects,
  skills,
  nav,
  casePath,
  type Lang,
  type Section,
} from "./data/content";
import Network from "./components/Network";
import CompactCard from "./components/CompactCard";
const Lab = lazy(() => import("./components/Lab")),
  Terminal = lazy(() => import("./components/Terminal")),
  GitHub = lazy(() => import("./components/GitHub")),
  Palette = lazy(() => import("./components/Palette"));
function Wordmark() {
  return (
    <span dir="ltr" className="wordmark">
      <img src="/art/mmdoo.webp" width="46" height="46" alt="" />
      MmDoo<span className="brand-dot">.</span>
    </span>
  );
}
function SectionHead({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker: string;
  children?: ReactNode;
}) {
  return (
    <div className="sectionhead">
      <div>
        <span className="eyebrow" dir="ltr">
          <i />
          {kicker}
        </span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
function OnView({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null),
    [show, set] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          set(true);
          obs.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    obs.observe(box.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={box} className="deferred">
      {show && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
}
export default function App({ lang, slug }: { lang: Lang; slug?: string }) {
  const fa = lang === "fa",
    home = fa ? "/fa/" : "/en/",
    current = projects.find((p) => p.slug === slug),
    { t } = useTranslation();
  const [menu, showMenu] = useState(false),
    [palette, showPalette] = useState(false),
    [active, activate] = useState<string>("home");
  const dirArrow = fa ? <ChevronLeft size={15} /> : <ChevronRight size={15} />;
  function swap() {
    const other = fa ? "en" : "fa";
    try {
      localStorage.setItem("mmdoo-language", other);
    } catch {
      /* Storage is optional. */
    }
    location.assign(
      (current ? casePath(other, current.slug) : "/" + other + "/") +
        location.hash,
    );
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        showPalette((p) => !p);
        showMenu(false);
      }
      if (e.key === "Escape") showMenu(false);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (current) return;
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) activate(e.target.id);
      },
      { rootMargin: "-12% 0px -52% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [current]);
  const link = (key: Section) => (current ? home + "#" + key : "#" + key);
  const navlinks = (Object.keys(nav) as Section[]).map((key) => (
    <a
      key={key}
      className={
        (current ? key === "projects" : active === key) ? "active" : ""
      }
      href={link(key)}
      onClick={() => showMenu(false)}
    >
      {t(key, { defaultValue: nav[key][lang] })}
    </a>
  ));
  const art = (s: string) => "/art/" + s + ".svg",
    read = fa ? "مطالعهٔ پروژه" : "Read case study";
  return (
    <>
      <a className="skip" href="#main">
        {fa ? "رفتن به محتوا" : "Skip to content"}
      </a>
      <header>
        <div className="navshell">
          <a className="brand" href={home} aria-label="MmDoo">
            <Wordmark />
          </a>
          <nav
            aria-label={fa ? "بخش‌های سایت" : "Main navigation"}
            className="wide-nav"
            dir={fa ? "rtl" : "ltr"}
          >
            {navlinks}
          </nav>
          <div className="navtools">
            <button
              className="shortcut"
              onClick={() => showPalette(true)}
              aria-label={
                fa ? "باز کردن فهرست فرمان‌ها" : "Open command palette"
              }
            >
              <Command size={14} />
              <kbd>K</kbd>
            </button>
            <button
              className="language"
              onClick={swap}
              aria-label={fa ? "EN · Switch to English" : "فا · تغییر به فارسی"}
            >
              <Languages size={16} />
              {fa ? "EN" : "فا"}
            </button>
            <button
              className="hamburger"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              aria-label={fa ? "منوی بخش‌ها" : "Navigation menu"}
              onClick={() => showMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" className="mobile-nav">
            {navlinks}
          </nav>
        )}
      </header>
      <main id="main" className="wrap">
        {current ? (
          <article className="casepage">
            <a className="back" href={home + "#projects"}>
              {dirArrow}
              {nav.projects[lang]}
            </a>
            <span className="eyebrow" dir="ltr">
              <i />
              ENGINEERING CASE STUDY
            </span>
            <h1>{current.name[lang]}</h1>
            <p className="lead">{current.summary[lang]}</p>
            <span className="chip">{current.category[lang]}</span>
            {(current.slug === "tavalodto" || current.slug === "banmc") && (
              <img
                className="caseart"
                src={art(current.slug)}
                width="580"
                height="220"
                alt=""
              />
            )}
            {[
              [
                fa ? "چالش فنی" : "Engineering challenge",
                current.challenge[lang],
              ],
              [fa ? "مسئولیت من" : "My responsibilities", current.role[lang]],
              [
                fa ? "معماری و پیاده‌سازی" : "Architecture & implementation",
                current.architecture[lang],
              ],
              ...(current.inProgress
                ? [
                    [
                      fa ? "در حال توسعه" : "In development",
                      current.inProgress[lang],
                    ],
                  ]
                : []),
            ].map(([h, p]) => (
              <section className="caserow" key={h}>
                <h2>{h}</h2>
                <p>{p}</p>
              </section>
            ))}
            {current.website && (
              <a className="button primary" href={current.website}>
                {fa ? "مشاهده فروشگاه" : "Visit storefront"}{" "}
                <ArrowUpRight size={15} />
              </a>
            )}
            <div className="techline" dir="ltr">
              {current.stack}
            </div>
            <a className="button outline" href={home + "#lab"}>
              {nav.lab[lang]}
              <Net size={16} />
            </a>
          </article>
        ) : (
          <>
            <section id="home" className="hero">
              <div className="intro">
                <div className="eyebrow" dir="ltr">
                  <i />
                  BACKEND &amp; INFRASTRUCTURE
                </div>
                <h1>{profile.name[lang]}</h1>
                <p className="hero-role">
                  {fa ? (
                    <>
                      <span>توسعه‌دهنده بک‌اند</span> و مهندس استقرار
                    </>
                  ) : (
                    <>
                      <span>Backend Developer</span> &amp; Deployment Engineer
                    </>
                  )}
                </p>
                <p className="bio">{profile.bio[lang]}</p>
                <div className="actions">
                  <a className="button primary" href="#projects">
                    <Layers3 size={18} />
                    {fa ? "مشاهده پروژه‌ها" : "Explore projects"}
                  </a>
                  <a className="button outline" href={profile.github}>
                    <Github size={17} />
                    {fa ? "گیت‌هاب من" : "View GitHub"}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
                <a className="contactlink" href="#contact">
                  {fa ? "ارتباط با من" : "Get in touch"} {dirArrow}
                </a>
              </div>
              <Network lang={lang} />
            </section>
            <div className="identitystrip">
              <span className="striptag">{profile.tagline[lang]}</span>
              <span>
                <MapPin />
                {profile.location[lang]}
              </span>
              <span>
                <Net />
                {fa ? "عضو هستهٔ فنی" : "Core technical member"}{" "}
                <bdi>yutadev</bdi>
              </span>
              <span dir="ltr" className="handle">
                <TerminalIcon />
                @029MP
              </span>
            </div>
            <section id="projects">
              <SectionHead
                title={fa ? "پروژه‌های منتخب" : "Selected projects"}
                kicker="SELECTED WORK"
              >
                <span className="sectionnote">
                  <BookOpen size={15} />
                  {fa ? "سه مطالعهٔ موردی" : "Three case studies"}
                </span>
              </SectionHead>
              <div className="features">
                {projects.slice(0, 1).map((p) => (
                  <CompactCard
                    key={p.slug}
                    className="feature-card"
                    image={art(p.slug)}
                    imageAlt=""
                    eyebrow={p.category[lang]}
                    title={p.name[lang]}
                    description={p.summary[lang]}
                    author={read}
                    readTime={p.label}
                    href={casePath(lang, p.slug)}
                  />
                ))}
              </div>
              <div className="projectrows">
                {projects.slice(1).map((p, i) => {
                  const Icon = [Net, Database][i];
                  return (
                    <a key={p.slug} href={casePath(lang, p.slug)}>
                      <span className="rowicon">
                        <Icon />
                      </span>
                      <div>
                        <small>{p.category[lang]}</small>
                        <h3>{p.name[lang]}</h3>
                        <p>{p.summary[lang]}</p>
                      </div>
                      <span className="rowlink">
                        {read} {dirArrow}
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
            <section id="about" className="aboutgrid">
              <div>
                <SectionHead
                  title={nav.about[lang]}
                  kicker="ENGINEERING NOTES"
                />
                <blockquote>{profile.tagline[lang]}</blockquote>
                <p>{profile.about[lang]}</p>
                <p>{profile.workflow[lang]}</p>
              </div>
              <aside className="ident">
                <Wordmark />
                <dl>
                  {[
                    [fa ? "شناسه" : "Handle", "029MP / immdoo"],
                    [fa ? "تیم" : "Team", "yutadev"],
                    [fa ? "تحصیلات" : "Education", profile.education[lang]],
                    [fa ? "موقعیت" : "Location", profile.location[lang]],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>
                        <bdi>{v}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </section>
            <section id="expertise">
              <SectionHead
                title={fa ? "تخصص‌های فنی" : "Technical expertise"}
                kicker="ENGINEERING TOOLKIT"
              />
              <div className="skillgrid">
                {skills.map(([s, list], i) => {
                  const Icon = [
                    Braces,
                    Database,
                    Server,
                    Net,
                    Monitor,
                    BrainCircuit,
                  ][i];
                  return (
                    <details key={s.en} open={i === 0 || undefined}>
                      <summary>
                        <Icon />
                        <strong>{s[lang]}</strong>
                        <Plus size={16} />
                      </summary>
                      <div>
                        {list.split(" · ").map((k) => (
                          <bdi className="chip" key={k}>
                            {k}
                          </bdi>
                        ))}
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
            <section id="lab">
              <SectionHead
                title={fa ? "آزمایشگاه زیرساخت" : "Infrastructure lab"}
                kicker="INFRASTRUCTURE LAB"
              />
              <OnView>
                <Lab lang={lang} />
              </OnView>
            </section>
            <section id="terminal">
              <SectionHead
                title={fa ? "ترمینال ممدو" : "MmDoo terminal"}
                kicker="LOCAL SHELL"
              />
              <OnView>
                <Terminal lang={lang} />
              </OnView>
            </section>
            <section id="github">
              <SectionHead
                title={fa ? "فعالیت در گیت‌هاب" : "On GitHub"}
                kicker="PUBLIC REPOSITORIES"
              >
                <a href={profile.github} className="textlink">
                  GitHub <ArrowUpRight size={15} />
                </a>
              </SectionHead>
              <OnView>
                <GitHub lang={lang} />
              </OnView>
            </section>
            <section id="contact" className="contact">
              <div>
                <SectionHead
                  title={fa ? "ارتباط با من" : "Get in touch"}
                  kicker="CONTACT"
                />
                <p>
                  <MapPin size={16} /> {profile.location[lang]}
                </p>
              </div>
              <div className="actions">
                <a className="button primary" href={profile.github}>
                  <Github size={17} /> GitHub / 029MP <ArrowUpRight size={15} />
                </a>
                {profile.social.map((s) => (
                  <a
                    className="button outline"
                    dir="ltr"
                    key={s.url}
                    href={s.url}
                  >
                    {s.url.startsWith("mailto:") ? (
                      <Mail size={18} />
                    ) : (
                      <Send size={18} />
                    )}
                    {s.label}
                  </a>
                ))}
                {profile.resume && (
                  <a href={profile.resume} download>
                    {fa ? "دانلود رزومه" : "Download résumé"}
                  </a>
                )}
              </div>
            </section>
          </>
        )}
      </main>
      <footer className="wrap">
        <Wordmark />
        <span>{profile.tagline[lang]}</span>
        <a href="#main" aria-label={fa ? "بازگشت به بالا" : "Back to top"}>
          <ArrowDown className="rotate-180" size={18} />
        </a>
      </footer>
      {palette && (
        <Suspense fallback={null}>
          <Palette
            lang={lang}
            home={current ? home : ""}
            close={() => showPalette(false)}
            swap={swap}
          />
        </Suspense>
      )}
    </>
  );
}
