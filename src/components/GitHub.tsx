import { useEffect, useState } from "react";
import { profile, type Lang } from "../data/content";
type Snapshot = {
  updated: string;
  avatar: string;
  followers: number;
  repos: number;
  stars: number;
  languages: { name: string; bytes: number }[];
  featured: { name: string; url: string }[];
  activity: { repo: string; type: string; date: string; url: string }[];
};
export default function GitHub({ lang }: { lang: Lang }) {
  const [data, set] = useState<Snapshot | null | undefined>(undefined);
  useEffect(() => {
    const c = new AbortController();
    fetch("/data/github.json", { signal: c.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((d) => set(d?.updated ? d : null))
      .catch(() => {
        if (!c.signal.aborted) set(null);
      });
    return () => c.abort();
  }, []);
  const fa = lang === "fa";
  return (
    <div className="gitpanel">
      {data ? (
        <>
          <div className="ghidentity">
            <img
              alt=""
              width="52"
              height="52"
              loading="lazy"
              src={data.avatar}
            />
            <div>
              <a href={profile.github} dir="ltr">
                @029MP
              </a>
              <small>
                {fa ? "به‌روزرسانی" : "Snapshot"} ·{" "}
                {new Date(data.updated).toLocaleDateString(
                  fa ? "fa-IR" : "en-GB",
                  { timeZone: "UTC" },
                )}
              </small>
            </div>
          </div>
          <dl className="stats">
            {[
              [data.repos, fa ? "مخزن عمومی" : "Public repositories"],
              [data.stars, fa ? "ستارهٔ دریافتی" : "Repository stars"],
              [data.followers, fa ? "دنبال‌کننده" : "Followers"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{Number(value).toLocaleString(lang)}</dd>
              </div>
            ))}
          </dl>
          {data.languages.length > 0 && (
            <p>
              {fa ? "زبان‌ها بر اساس حجم کد" : "Languages by code volume"} ·{" "}
              <bdi>{data.languages.map((l) => l.name).join(" / ")}</bdi>
            </p>
          )}
          <div>
            {data.featured.map((r) => (
              <a className="chip" href={r.url} key={r.name}>
                {r.name}
              </a>
            ))}
          </div>
          {data.activity.length > 0 && (
            <details>
              <summary>
                {fa ? "فعالیت عمومی اخیر" : "Recent public activity"}
              </summary>
              {data.activity.map((e, i) => (
                <p key={i}>
                  <a href={e.url}>
                    <bdi>{e.repo}</bdi>
                  </a>{" "}
                  · <bdi>{e.type}</bdi> ·{" "}
                  {new Date(e.date).toLocaleDateString(lang)}
                </p>
              ))}
            </details>
          )}
        </>
      ) : (
        <p role="status">
          {data === undefined
            ? fa
              ? "در حال خواندن داده‌ها…"
              : "Loading snapshot…"
            : fa
              ? "داده‌های گیت‌هاب فعلاً در دسترس نیست."
              : "GitHub data is currently unavailable."}
        </p>
      )}
    </div>
  );
}
