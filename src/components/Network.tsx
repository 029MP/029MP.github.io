import { useEffect, useRef, useState } from "react";
import { Pause, Play, ScanLine } from "lucide-react";
import { nodes, type Lang } from "../data/content";
const ports = [
  { x: 25, y: 88, r: "M139 88H169L232 125" },
  { x: 371, y: 82, r: "M371 82H350L310 105" },
  { x: 391, y: 179, r: "M391 179H365L328 157" },
  { x: 366, y: 291, r: "M366 291H345L283 254" },
  { x: 24, y: 285, r: "M139 285H156L209 254" },
  { x: 8, y: 186, r: "M122 186H155L194 164" },
];
function Hardware() {
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient
          id="lid"
          x2=".8"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#45687b" />
          <stop offset=".48" stopColor="#223c4e" />
          <stop offset="1" stopColor="#162a36" />
        </linearGradient>
        <linearGradient id="face">
          <stop stopColor="#263b49" />
          <stop offset="1" stopColor="#101d26" />
        </linearGradient>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 5L5 0" stroke="#6c9cae" strokeWidth=".6" />
        </pattern>
      </defs>
      <path
        d="m143 210 116 64 111-62-117-62z"
        fill="none"
        stroke="#376679"
        strokeDasharray="3 5"
      />
      {[174, 143, 112].map((y, i) => (
        <g key={y} transform={"translate(0 " + y + ")"}>
          <path
            d="m159 0 93-52 96 51-94 54Z"
            fill="url(#lid)"
            stroke="#7199a9"
          />
          <path
            d="m159 0 95 53v24l-95-53z"
            fill="url(#face)"
            stroke="#547889"
          />
          <path d="m254 53 94-54v24l-94 54z" fill="#13232e" stroke="#4e7182" />
          {i === 2 && (
            <text
              transform="matrix(.75,-.43,0,.9,266,58)"
              fontSize="12"
              fill="#bbd6e2"
            >
              MmDoo
            </text>
          )}
          <path
            d="m162 4 88 49m7 0 87-49"
            stroke={i === 2 ? "#5eead4" : "#528cac"}
            strokeWidth="2"
          />
          {Array.from({ length: 12 }, (_, k) => (
            <path
              key={k}
              d={"M" + (170 + k * 4.5) + " " + (10 + k * 2.5) + "v8"}
              stroke="#7895a4"
              strokeWidth="1.2"
            />
          ))}
          {[0, 1, 2].map((k) => (
            <path
              key={k}
              d={"M" + (276 + 12 * k) + " " + (48 - k * 7) + "l7-4v4l-7 4z"}
              fill={k === 0 ? "#5eead4" : "#548b9e"}
            />
          ))}
          {i === 2 && (
            <g>
              <path
                d="m174 0 78-44 80 42-78 44z"
                fill="none"
                stroke="#628492"
              />
              <path d="m187-2 21-12 58 31-21 12z" fill="url(#hatch)" />
              <g transform="matrix(.88,.48,-.9,.51,227,-19)">
                <path
                  d="M2 24V0l14 15L30 0v24m7 0V0l14 15L65 0v24"
                  fill="none"
                  stroke="#b6e8f1"
                  strokeWidth="4"
                />
              </g>
            </g>
          )}
        </g>
      ))}
    </g>
  );
}
export default function Network({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0),
    [pause, setPause] = useState(false),
    [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) =>
      setVisible(e.isIntersecting),
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const fa = lang === "fa";
  return (
    <figure
      ref={ref}
      className={"network " + (pause || !visible ? "paused" : "")}
    >
      <div className="instrument" dir="ltr">
        <span>
          <ScanLine size={15} /> INFRASTRUCTURE TOPOLOGY
        </span>
        <button
          onClick={() => setPause(!pause)}
          aria-label={
            fa ? "توقف یا پخش حرکت بسته‌ها" : "Pause or play packet motion"
          }
          aria-pressed={pause}
        >
          {pause ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      <svg
        className="machine"
        viewBox="0 27 512 303"
        direction="ltr"
        aria-label={fa ? "شبکهٔ تخصص‌های ممدو" : "MmDoo expertise network"}
        role="group"
      >
        <defs>
          <pattern
            id="grid"
            width="31"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0L31 18M31 0L0 18" stroke="#294350" strokeWidth=".55" />
          </pattern>
          <radialGradient id="falloff">
            <stop stopColor="white" />
            <stop offset="1" stopColor="black" />
          </radialGradient>
          <mask id="plate">
            <ellipse cx="258" cy="192" rx="250" ry="149" fill="url(#falloff)" />
          </mask>
        </defs>
        <rect width="512" height="350" fill="url(#grid)" mask="url(#plate)" />
        {ports.map((p, i) => (
          <g key={p.r}>
            <path
              d={p.r}
              fill="none"
              stroke={active === i ? "#5eead4" : "#436a7a"}
              strokeWidth={active === i ? 2 : 1.2}
            />
            <path
              className="packet"
              d={p.r}
              fill="none"
              stroke="var(--mint)"
              pathLength="100"
              strokeDasharray="4 96"
              style={{ animationDelay: -i * 0.6 + "s" }}
            />
          </g>
        ))}
        <Hardware />
        {ports.map((p, i) => (
          <g
            key={p.x + ":" + p.y}
            className="port"
            role="button"
            aria-label={nodes[i][0]}
            tabIndex={0}
            aria-pressed={active === i}
            onFocus={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(i);
              }
            }}
            transform={"translate(" + p.x + " " + (p.y - 16) + ")"}
          >
            <rect
              width="112"
              height="32"
              rx="5"
              fill={active === i ? "#142c34" : "#111c24"}
              stroke={active === i ? "#5eead4" : "#345462"}
            />
            <svg x="9" y="8" width="16" height="16" viewBox="0 0 24 24">
              <use href={"/art/tech.svg#n" + i} />
            </svg>
            <text x="32" y="21" fill="#d9e6eb" fontSize="12">
              {nodes[i][0]}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        <span className="port-light" />
        <bdi>{nodes[active][0]}</bdi>
        <span>{nodes[active][1][lang]}</span>
      </figcaption>
    </figure>
  );
}
