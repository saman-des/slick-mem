import type { CSSProperties, ReactNode } from "react";

import { useReducedMotion } from "motion/react";
import { siGmail, siGooglecalendar, siWhatsapp } from "simple-icons";

import { Reveal, Words } from "./fx.tsx";

/**
 * "How it works": three steps, each with a small drawing that keeps moving.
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
  const T = [cx - a + b, cy - (a + b) / 2];
  const R = [cx + a + b, cy + (a - b) / 2];
  const B = [cx + a - b, cy + (a + b) / 2];
  const L = [cx - a - b, cy + (b - a) / 2];
  const pts = (...p: number[][]) => p.map(([x, y]) => `${x},${y}`).join(" ");
  const down = ([x, y]: number[]) => [x, y + t];
  const lit = tone === "lit";
  const edge = lit ? "rgb(205 225 255 / 0.85)" : "rgb(140 170 255 / 0.34)";

  return (
    <g strokeLinejoin="round" strokeWidth={lit ? 1.4 : 1.1}>
      <polygon fill={lit ? "#1437c2" : "rgb(9 14 44 / 0.92)"} points={pts(L, B, down(B), down(L))} stroke={edge} />
      <polygon fill={lit ? "#0d2797" : "rgb(5 9 30 / 0.92)"} points={pts(B, R, down(R), down(B))} stroke={edge} />
      <polygon fill={lit ? "url(#lp-lit)" : "url(#lp-wire)"} points={pts(T, R, B, L)} stroke={edge} />
      {children ? <g transform={`matrix(1 0.5 -1 0.5 ${cx} ${cy})`}>{children}</g> : null}
    </g>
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

/** The placeholder logo, lying flat on a slab. */
function FlatMark() {
  return (
    <g>
      <circle fill="none" opacity="0.55" r="25" stroke="#fff" strokeWidth="2.6" />
      <circle fill="#fff" r="13" />
      <circle cx="25" cy="0" fill="#fff" r="4.6" />
    </g>
  );
}

/* ---- 1. Connect: your apps become layers of one stack ---- */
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

/* ---- 2. Remember: every person is linked to one memory ---- */
function ArtRemember() {
  const c = { x: 180, y: 158 };
  const d = 96;
  const nodes = [
    { x: c.x - d, y: c.y - d / 2, photo: "/avatars/jordan.jpg", back: true },
    { x: c.x + d, y: c.y - d / 2, photo: "/avatars/maya.jpg", back: true },
    { x: c.x - d, y: c.y + d / 2, photo: "/avatars/lisa.jpg", back: false },
    { x: c.x + d, y: c.y + d / 2, photo: "/avatars/sam.jpg", back: false },
  ];
  const floor = 20;

  const node = (n: (typeof nodes)[number], i: number) => (
    <g key={n.photo} className="lp-bob" style={bob(i * 0.45, 7)}>
      <Slab a={20} cx={n.x} cy={n.y} t={16} />
      <clipPath id={`lp-face-${i}`}>
        <circle cx={n.x} cy={n.y - 34} r="17" />
      </clipPath>
      <image
        clipPath={`url(#lp-face-${i})`}
        height="34"
        href={n.photo}
        preserveAspectRatio="xMidYMid slice"
        width="34"
        x={n.x - 17}
        y={n.y - 51}
      />
      <circle cx={n.x} cy={n.y - 34} r="17" stroke="rgb(220 235 255 / 0.75)" strokeWidth="1.5" />
    </g>
  );

  return (
    <svg className="lp-art" fill="none" viewBox="0 0 360 300">
      <Paints />
      <ellipse cx="180" cy="186" fill="url(#lp-pool)" rx="160" ry="70" />
      {nodes.map((n, i) => {
        const path = `M${n.x} ${n.y + floor} L${c.x} ${c.y + floor}`;
        return (
          <g key={n.photo}>
            <path d={path} stroke="rgb(140 170 255 / 0.36)" strokeLinecap="round" strokeWidth="1.2" />
            <Spark begin={i * 0.55} dur={2.2} path={path} />
          </g>
        );
      })}
      {nodes.filter((n) => n.back).map((n) => node(n, nodes.indexOf(n)))}
      <g className="lp-bob lp-glow" style={bob(0.2, 9)}>
        <Slab a={30} cx={c.x} cy={c.y} t={26} tone="lit">
          <g transform="scale(0.72)">
            <FlatMark />
          </g>
        </Slab>
      </g>
      {nodes.filter((n) => !n.back).map((n) => node(n, nodes.indexOf(n)))}
    </svg>
  );
}

/* ---- 3. Approve: drafts wait, one gets your yes ---- */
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
    text: "Start with two or three: email, chat, calendar. SlickMemory only reads what you allow.",
    art: <ArtConnect />,
  },
  {
    no: "2. Remember",
    title: "It builds your memory",
    text: "Promises, dates and replies are gathered into one page per person. Every fact shows where it came from.",
    art: <ArtRemember />,
  },
  {
    no: "3. Approve",
    title: "You say yes, it acts",
    text: "It drafts the reply, the reminder or the order. You see the exact words before anything goes out.",
    art: <ArtApprove />,
  },
];

export function Steps() {
  return (
    <section className="lp-section" id="how">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"From scattered apps\nto one clear memory"} />
          <Reveal delay={0.15}>
            <p className="lp-lede">Three steps and a few minutes. There is nothing to file, tag or organise yourself.</p>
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
