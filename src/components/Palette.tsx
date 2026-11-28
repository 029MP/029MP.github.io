import { motion, useReducedMotion } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { Search, X, CornerDownLeft } from "lucide-react";
import { nav, profile, type Lang } from "../data/content";
export default function Palette({
  lang,
  close,
  swap,
  home,
}: {
  lang: Lang;
  close: () => void;
  swap: () => void;
  home: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null);
  const [q, query] = useState(""),
    [index, select] = useState(0);
  useEffect(() => {
    const d = dialog.current;
    const last = document.activeElement as HTMLElement;
    d?.showModal();
    input.current?.focus();
    return () => {
      d?.close();
      last?.focus();
    };
  }, []);
  const reduced = useReducedMotion();
  const fa = lang === "fa";
  const actions = [
    ...Object.entries(nav).map(([key, n]) => ({
      label: n[lang],
      alias: key,
      run: () => {
        location.href = home + "#" + key;
      },
    })),
    {
      label: fa ? "باز کردن ترمینال" : "Open terminal",
      alias: "terminal",
      run: () => {
        location.href = home + "#terminal";
      },
    },
    {
      label: fa ? "پروفایل گیت‌هاب" : "GitHub profile",
      alias: "github profile",
      run: () => location.assign(profile.github),
    },
    {
      label: fa ? "تغییر زبان به انگلیسی" : "Switch to Persian (فارسی)",
      alias: "language",
      run: swap,
    },
    ...(profile.resume
      ? [
          {
            label: fa ? "دانلود رزومه" : "Download résumé",
            alias: "resume",
            run: () => location.assign(profile.resume!),
          },
        ]
      : []),
  ];
  const filtered = actions.filter((a) =>
    (a.label + " " + a.alias).toLowerCase().includes(q.trim().toLowerCase()),
  );
  function execute(i: number) {
    if (filtered[i]) {
      close();
      filtered[i].run();
    }
  }
  return (
    <dialog
      className="palette"
      ref={dialog}
      aria-label={fa ? "فهرست فرمان‌ها" : "Command palette"}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const next = Math.max(
            0,
            Math.min(
              filtered.length - 1,
              index + (e.key === "ArrowDown" ? 1 : -1),
            ),
          );
          dialog.current
            ?.querySelector<HTMLButtonElement>(
              '[data-command-index="' + next + '"]',
            )
            ?.focus();
        }
      }}
    >
      <div className="searchrow">
        <Search />
        <input
          ref={input}
          aria-label={fa ? "جست‌وجوی فرمان" : "Search commands"}
          placeholder={fa ? "جست‌وجوی فرمان…" : "Search commands…"}
          value={q}
          onChange={(e) => {
            query(e.target.value);
            select(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              execute(index);
            }
          }}
        />
        <button onClick={close} aria-label={fa ? "بستن" : "Close"}>
          <X />
        </button>
      </div>
      <motion.div
        initial={reduced ? false : { opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="results"
      >
        {filtered.map((a, i) => (
          <button
            className={i === index ? "picked" : ""}
            key={a.alias}
            data-command-index={i}
            onFocus={() => select(i)}
            onMouseEnter={() => select(i)}
            onClick={() => execute(i)}
          >
            {a.label}
            <CornerDownLeft size={14} />
          </button>
        ))}
        {!filtered.length && (
          <p>{fa ? "فرمانی پیدا نشد." : "No matching command."}</p>
        )}
      </motion.div>
    </dialog>
  );
}
