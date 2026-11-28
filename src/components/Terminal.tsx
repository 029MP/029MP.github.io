import { useState, useEffect, useRef } from "react";
import { TerminalSquare, Play, Trash2 } from "lucide-react";
import { commands, complete, reply } from "../data/commands";
import type { Lang } from "../data/content";
export default function Terminal({ lang }: { lang: Lang }) {
  const fa = lang === "fa",
    [value, write] = useState(""),
    [history, remember] = useState<string[]>([]),
    [lines, log] = useState<{ cmd: string; historyLength: number }[]>([
      { cmd: "whoami", historyLength: 0 },
    ]),
    [index, seek] = useState(0);
  const out = useRef<HTMLDivElement>(null),
    field = useRef<HTMLInputElement>(null),
    draft = useRef("");
  useEffect(() => {
    if (out.current) out.current.scrollTop = out.current.scrollHeight;
  }, [lines]);
  function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    const list = [...history, cmd];
    remember(list);
    seek(list.length);
    log(
      cmd.toLowerCase() === "clear"
        ? []
        : [...lines, { cmd, historyLength: list.length }],
    );
    write("");
    draft.current = "";
    field.current?.focus();
  }
  return (
    <div className="terminal">
      <div className="terminalbar" dir="ltr">
        <TerminalSquare size={16} /> mmdoo / shell{" "}
        <span>{fa ? "شبیه‌ساز محلی" : "local simulation"}</span>
        <button
          className="shell-clear"
          onClick={() => run("clear")}
          aria-label={fa ? "پاک کردن خروجی" : "Clear output"}
        >
          <Trash2 size={16} />
        </button>
      </div>
      <div
        ref={out}
        className="output"
        role="log"
        aria-live="polite"
        tabIndex={0}
      >
        {lines.map(({ cmd: line, historyLength }, i) => (
          <div key={i}>
            <code dir="ltr">$ {line}</code>
            <pre dir={line === "neofetch" ? "ltr" : "auto"}>
              {reply(line, lang, history.slice(0, historyLength))}
            </pre>
          </div>
        ))}
      </div>
      <form
        noValidate
        dir="ltr"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
      >
        <label htmlFor="shell">visitor@mmdoo:~$</label>
        <input
          id="shell"
          ref={field}
          aria-label={fa ? "دستور ترمینال" : "Terminal command"}
          value={value}
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="off"
          onChange={(e) => {
            write(e.target.value);
            seek(history.length);
          }}
          onKeyDown={(e) => {
            if (
              e.key === "Tab" &&
              complete(value).length === 1 &&
              complete(value)[0] !== value
            ) {
              e.preventDefault();
              write(complete(value)[0]);
            }
            if (["ArrowUp", "ArrowDown"].includes(e.key)) {
              e.preventDefault();
              if (index === history.length) draft.current = value;
              const next = Math.min(
                history.length,
                Math.max(0, index + (e.key === "ArrowUp" ? -1 : 1)),
              );
              seek(next);
              write(history[next] ?? draft.current);
            }
          }}
        />
        <button>
          <Play size={14} /> {fa ? "اجرا" : "Run"}
        </button>
      </form>
      <p className="shell-hint">
        {fa
          ? "↑ و ↓ تاریخچه · Tab تکمیل دستور · Enter اجرا"
          : "↑ / ↓ History · Tab complete · Enter run"}
      </p>
      <div className="suggest" dir="ltr">
        {(value
          ? complete(value)
          : [commands[0], "projects", "contact", "neofetch"]
        )
          .slice(0, 4)
          .map((c) => (
            <button key={c} onClick={() => run(c)}>
              {c}
            </button>
          ))}
      </div>
    </div>
  );
}
