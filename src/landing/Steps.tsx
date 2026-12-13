import type { CSSProperties, ReactNode } from "react";

import { useId } from "react";

import { useReducedMotion } from "motion/react";
import { siGmail, siGooglecalendar, siWhatsapp } from "simple-icons";

import { Reveal, Words } from "./fx.tsx";

/**
 * "How it works": three steps, each with a small drawing that keeps moving.
 * Slick speaks first, you decide, you get your time back.
 *
 * The drawings are made here from a few simple pieces (slabs seen from above
 * at an angle), so they stay sharp at any size and match the app's blue.
 * Nothing is an image file.
 */

type Tone = "wire" | "lit";

/**
 * One slab, seen from above at an angle. (cx, cy) is the middle of its top
 * face; `a` and `b` are half its width and depth; `t` is its thickness.
 * Children are drawn lying flat on the top face.
 */
function Slab({
  cx,
  cy,
  a,
  b = a,
  t,
  tone = "wire",
  children,
}: {
  cx: number;
  cy: number;
  a: number;
  b?: number;
  t: number;
  tone?: Tone;
  children?: ReactNode;
}) {
  const id = useId();
  const T = [cx - a + b, cy - (a + b) / 2];
  const R = [cx + a + b, cy + (a - b) / 2];
  const B = [cx + a - b, cy + (a + b) / 2];
  const L = [cx - a - b, cy + (b - a) / 2];
  const pts = (...p: number[][]) => p.map(([x, y]) => `${x},${y}`).join(" ");
  const down = ([x, y]: number[]) => [x, y + t];
  const lit = tone === "lit";
  const edge = lit ? "rgb(205 225 255 / 0.85)" : "rgb(140 170 255 / 0.34)";
  // The outline of the whole slab, with its corners rounded off a little.
  const outline = rounded([T, R, down(R), down(B), down(L), L], Math.min(6, a * 0.16, t * 0.9));

  return (
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth={lit ? 1.4 : 1.1}>
      <clipPath id={`${id}clip`}>
        <path d={outline} />
      </clipPath>
      <g clipPath={`url(#${id}clip)`}>
        <polygon fill={lit ? "#1437c2" : "rgb(9 14 44 / 0.92)"} points={pts(L, B, down(B), down(L))} />
        <polygon fill={lit ? "#0d2797" : "rgb(5 9 30 / 0.92)"} points={pts(B, R, down(R), down(B))} />
        <polygon fill={lit ? "url(#lp-lit)" : "url(#lp-wire)"} points={pts(T, R, B, L)} />
      </g>
      <path d={outline} stroke={edge} />
      <path d={`M${pts(L)} L${pts(B)} L${pts(R)} M${pts(B)} L${pts(down(B))}`} stroke={edge} />
      {children ? <g transform={`matrix(1 0.5 -1 0.5 ${cx} ${cy})`}>{children}</g> : null}
    </g>
  );
}

/** A closed path through the points, with each corner rounded by `r`. */
function rounded(points: number[][], r: number) {
  const n = points.length;
  const toward = (from: number[], to: number[]) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const len = Math.hypot(dx, dy) || 1;
    const d = Math.min(r, len / 2);
    return [from[0] + (dx / len) * d, from[1] + (dy / len) * d];
  };
  const f = (p: number[]) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;

  return (
    points
      .map((p, i) => {
        const before = toward(p, points[(i + n - 1) % n]);
        const after = toward(p, points[(i + 1) % n]);
        return `${i === 0 ? "M" : "L"}${f(before)} Q${f(p)} ${f(after)}`;
      })
      .join(" ") + " Z"
  );
}

/** Shared paints for the three drawings. */
function Paints() {
  return (
    <defs>
      <linearGradient id="lp-lit" x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#8cb8ff" />
        <stop offset="0.5" stopColor="#3f7dff" />
        <stop offset="1" stopColor="#2459f5" />
      </linearGradient>
      <linearGradient id="lp-wire" x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="rgb(40 60 150 / 0.55)" />
        <stop offset="1" stopColor="rgb(10 16 52 / 0.9)" />
      </linearGradient>
      <radialGradient id="lp-pool">
        <stop stopColor="rgb(44 104 255 / 0.55)" />
        <stop offset="1" stopColor="rgb(44 104 255 / 0)" />
      </radialGradient>
    </defs>
  );
}

const bob = (delay: number, amp: number): CSSProperties => ({ "--d": `${delay}s`, "--amp": `${amp}px` }) as CSSProperties;

/** A small light that runs along a path, over and over. */
function Spark({ path, dur, begin = 0 }: { path: string; dur: number; begin?: number }) {
  const still = useReducedMotion();
  if (still) return null;

  return (
    <circle fill="#cfe2ff" r="2.6">
      <animateMotion begin={`${begin}s`} dur={`${dur}s`} path={path} repeatCount="indefinite" />
      <animate attributeName="opacity" begin={`${begin}s`} dur={`${dur}s`} repeatCount="indefinite" values="0;1;1;0" />
    </circle>
  );
}

/** Slick's face, lying flat on a slab. */
function FlatMark() {
  return (
    <g>
      <circle fill="#fff" r="22" />
      <rect fill="#1d4fe8" height="15" rx="3.2" width="6.4" x="-10" y="-7.5" />
      <rect fill="#1d4fe8" height="15" rx="3.2" width="6.4" x="3.6" y="-7.5" />
    </g>
  );
}

/* ---- 1. Slick speaks first: work from your apps, gathered into one brief ---- */
function ArtConnect() {
  const apps = [
    { icon: siGmail, x: 62, y: 92, to: "M62 92 C 100 96, 120 112, 150 126" },
    { icon: siWhatsapp, x: 300, y: 118, to: "M300 118 C 268 122, 240 132, 212 142" },
    { icon: siGooglecalendar, x: 58, y: 206, to: "M58 206 C 92 204, 116 190, 146 176" },
  ];

  return (
    <svg className="lp-art" fill="none" viewBox="0 0 360 300">
      <Paints />
      <ellipse cx="180" cy="226" fill="url(#lp-pool)" rx="150" ry="52" />
      {apps.map((app, i) => (
        <g key={app.icon.slug}>
          <path d={app.to} stroke="rgb(140 170 255 / 0.3)" strokeDasharray="3 5" strokeLinecap="round" />
          <Spark begin={i * 0.7} dur={2.4} path={app.to} />
        </g>
      ))}
      {[208, 184, 160, 136].map((cy, i) => (
        <g key={cy} className="lp-bob" style={bob(0, i * 5)}>
          <Slab a={42} cx={180} cy={cy} t={9} />
        </g>
      ))}
      <g className="lp-bob lp-glow" style={bob(0, 24)}>
        <Slab a={42} cx={180} cy={104} t={12} tone="lit">
          <FlatMark />
        </Slab>
      </g>
      {apps.map((app, i) => (
        <g key={app.icon.slug} className="lp-bob" style={bob(i * 0.6, 6)}>
          <circle cx={app.x} cy={app.y} fill="rgb(14 22 62)" r="19" stroke="rgb(160 190 255 / 0.4)" />
          <path d={app.icon.path} fill="#fff" transform={`translate(${app.x - 9} ${app.y - 9}) scale(0.75)`} />
        </g>
      ))}
    </svg>
  );
}

/* ---- 3. Time back: the minutes add up, week after week ---- */
function ArtTime() {
  const still = useReducedMotion();
  const bars = [
    { cx: 84, base: 190, h: 18 },
    { cx: 132, base: 214, h: 36 },
    { cx: 180, base: 238, h: 56 },
  ];
  const flow = "M180 172 C 206 150, 232 138, 262 126";

  return (
    <svg className="lp-art" fill="none" viewBox="0 0 360 300">
      <Paints />
      <ellipse cx="180" cy="232" fill="url(#lp-pool)" rx="156" ry="56" />
      <path d={flow} stroke="rgb(140 170 255 / 0.3)" strokeDasharray="3 5" strokeLinecap="round" />
      <Spark dur={2.4} path={flow} />
      <g className="lp-bob lp-glow" style={bob(0, 10)}>
        <Slab a={32} cx={270} cy={120} t={11} tone="lit">
          <circle fill="none" r="23" stroke="#fff" strokeWidth="3.2" />
          <line stroke="#fff" strokeLinecap="round" strokeWidth="3.6" x1="0" x2="0" y1="0" y2="-13" />
          <line stroke="#fff" strokeLinecap="round" strokeWidth="3.2" x1="0" x2="15" y1="0" y2="0">
            {still ? null : (
              <animateTransform attributeName="transform" dur="7s" from="0" repeatCount="indefinite" to="360" type="rotate" />
            )}
          </line>
          <circle fill="#fff" r="3" />
        </Slab>
      </g>
      {bars.map((bar, i) => (
        <g key={bar.cx} className="lp-bob" style={bob(i * 0.4, 4 + i * 2)}>
          <Slab a={18} cx={bar.cx} cy={bar.base - bar.h} t={bar.h} tone={i === 2 ? "lit" : "wire"} />
        </g>
      ))}
    </svg>
  );
}

/* ---- 2. Decide: things wait ready, one gets your yes ---- */
function ArtApprove() {
  const lines = (color: string, write = false) =>
    [-26, -13, 0, 13].map((y, i) => (
      <line
        key={y}
        className={write ? "lp-write" : undefined}
        stroke={color}
        strokeLinecap="round"
        strokeWidth={write ? 4.4 : 3}
        style={{ "--i": i } as CSSProperties}
        x1={-17}
        x2={i === 3 ? 4 : 17}
        y1={y}
        y2={y}
      />
    ));

  return (
    <svg className="lp-art" fill="none" viewBox="0 0 360 300">
      <Paints />
      <ellipse cx="186" cy="216" fill="url(#lp-pool)" rx="150" ry="56" />
      <path d="M116 112 V178 M250 96 V150" stroke="rgb(140 170 255 / 0.3)" strokeDasharray="3 5" strokeLinecap="round" />
      <g className="lp-bob" style={bob(0.3, 8)}>
        <Slab a={28} b={40} cx={116} cy={104} t={5}>
          {lines("rgb(150 180 255 / 0.5)")}
        </Slab>
      </g>
      <g className="lp-bob" style={bob(0.9, 8)}>
        <Slab a={28} b={40} cx={250} cy={88} t={5}>
          {lines("rgb(150 180 255 / 0.5)")}
        </Slab>
      </g>
      <g className="lp-bob lp-glow" style={bob(0, 10)}>
        <Slab a={34} b={48} cx={184} cy={186} t={8} tone="lit">
          {lines("#fff", true)}
        </Slab>
        <g className="lp-pop">
          <circle cx="252" cy="150" fill="#fff" r="19" />
          <path d="M243.5 150.5l6 6 11-12.5" stroke="#1d4fe8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.6" />
        </g>
      </g>
    </svg>
  );
}

const STEPS = [
  {
    no: "1. Connect",
    title: "Connect your apps",
    text: "Email, messages, calendar and contacts. You pick which ones, and Slick links the people, bills and plans in them into one memory.",
    art: <ArtConnect />,
  },
  {
    no: "2. Approve",
    title: "You approve, Slick does it",
    text: "Replies, payments and bookings wait for your OK. Small things run on their own, if you let them.",
    art: <ArtApprove />,
  },
  {
    no: "3. Time back",
    title: "You get your time back",
    text: "Slick counts the hours and money it saves you. Every week you see exactly how much.",
    art: <ArtTime />,
  },
];

export function Steps() {
  return (
    <section className="lp-section" id="how">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Chat apps wait for a question.\nSlick walks in with the work done."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">
              Every morning Slick tells you what it handled and what needs you. You make the calls. Slick does the rest.
            </p>
          </Reveal>
        </header>
        <div className="lp-steps">
          {STEPS.map((step, i) => (
            <Reveal key={step.no} className="lp-step" delay={i * 0.12}>
              <p className="lp-step__no">{step.no}</p>
              <div aria-hidden="true" className="lp-step__art">
                {step.art}
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
