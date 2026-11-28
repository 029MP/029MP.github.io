import { useState } from "react";
import { Workflow, Play, Pause } from "lucide-react";
import { labs } from "../data/lab";
import type { Lang } from "../data/content";
export default function Lab({ lang }: { lang: Lang }) {
  const [choice, choose] = useState(0),
    [node, select] = useState(0),
    [running, run] = useState(false);
  const demo = labs[choice],
    fa = lang === "fa";
  return (
    <div className="labbox">
      <div className="labchoices">
        {labs.map((d, i) => (
          <button
            key={d.name.en}
            aria-pressed={choice === i}
            onClick={() => {
              choose(i);
              select(0);
              run(false);
            }}
          >
            {d.name[lang]}
          </button>
        ))}
      </div>
      <div className="labboard">
        <div className="labhead">
          <span>
            <Workflow size={15} />
            {fa ? "مدل مفهومی جریان درخواست" : "Conceptual request flow"}
          </span>
          <button aria-pressed={running} onClick={() => run(!running)}>
            {running ? <Pause size={14} /> : <Play size={14} />}{" "}
            {running
              ? fa
                ? "توقف"
                : "Pause"
              : fa
                ? "اجرای جریان"
                : "Trace request"}
          </button>
        </div>
        <svg
          role="img"
          aria-label={demo.name[lang]}
          direction="ltr"
          viewBox="0 0 605 205"
        >
          <defs>
            <marker
              id="arrow"
              orient="auto"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
            >
              <path d="M0 0 10 5 0 10" fill="var(--mint)" />
            </marker>
          </defs>
          {demo.edges.map(([a, b], i) => {
            const [x, y] = demo.pos[a],
              [ex, ey] = demo.pos[b],
              mid = (x + ex) / 2;
            const d =
              "M" +
              (x + 57) +
              " " +
              y +
              " H" +
              mid +
              " V" +
              ey +
              " H" +
              (ex - 59);
            return (
              <g key={i}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--muted)"
                  markerEnd="url(#arrow)"
                />
                {running && (
                  <path
                    d={d}
                    className="packet"
                    fill="none"
                    stroke="var(--mint)"
                    strokeWidth="3"
                    pathLength="100"
                    strokeDasharray="12 88"
                  />
                )}
              </g>
            );
          })}
          {demo.nodes.map((n, i) => (
            <g
              key={n.label}
              onClick={() => select(i)}
              transform={"translate(" + demo.pos[i].join(" ") + ")"}
            >
              <rect
                x="-56"
                y="-23"
                width="112"
                height="46"
                rx="5"
                fill="var(--surface)"
                stroke={i === node ? "var(--mint)" : "var(--border)"}
              />
              <text textAnchor="middle" y="4" fill="var(--text)" fontSize="12">
                {n.label}
              </text>
            </g>
          ))}
        </svg>
        <div className="nodechoices" dir="ltr">
          {demo.nodes.map((n, i) => (
            <button
              key={n.label}
              aria-pressed={node === i}
              onClick={() => select(i)}
            >
              {n.label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <bdi>{demo.nodes[node].label}</bdi> · {demo.nodes[node].info[lang]}
        </p>
      </div>
    </div>
  );
}
