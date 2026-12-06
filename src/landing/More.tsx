import type { CSSProperties } from "react";

import { useLayoutEffect, useRef, useState } from "react";

import {
  GraduationCap,
  Languages,
  Lock,
  ArrowRight,
  ArrowUp,
  Check,
  type LucideIcon,
  Mic,
  Plane,
  ReceiptText,
  ShieldCheck,
  ShoppingBasket,
  Utensils,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Link } from "react-router";

import { LogoMark } from "../screens/auth/parts.tsx";
import { Glass, type GlassName } from "../screens/home/icons.tsx";
import { APPS, Logo } from "./brands.tsx";
import { EASE, Reveal, Words, usePhase, useTyped } from "./fx.tsx";

/* ---- Control: what Slick may do alone, and what always waits for you ---- */

/** Small jobs the user can switch on. One is shown off, to make clear it is a choice. */
const ALONE: { label: string; on: boolean }[] = [
  { label: "Block spam calls", on: true },
  { label: "Log meals and workouts", on: true },
  { label: "Track packages", on: true },
  { label: "Draft replies (never sends them)", on: true },
  { label: "Add reminders you asked for", on: false },
];

const ALWAYS_ASKS = [
  "Paying or moving money",
  "Sending messages and emails",
  "Booking, buying or cancelling",
  "Sharing anything about you",
  "Deleting anything",
];

/** Product facts, not statistics: each one is a rule the app follows. */
const FACTS: { icon: GlassName; n: string; label: string }[] = [
  { icon: "lock", n: "0", label: "payments, messages or bookings without your yes" },
  { icon: "assistant", n: "5", label: "small jobs Slick can run alone, if you let it" },
  { icon: "approvals", n: "1", label: "tap to switch any of them off again" },
];

export function Control() {
  return (
    <section className="lp-section">
      <div className="lp-wrap lp-narrow">
        <header className="lp-head">
          <Words className="lp-h2" text={"You decide what Slick\ncan do on its own"} />
          <Reveal delay={0.15}>
            <p className="lp-lede">
              Slick starts out asking about everything. As you trust it, let small, safe jobs run by themselves, and
              switch them off anytime.
            </p>
          </Reveal>
        </header>
        <Reveal className="lp-compare lp-control">
          <div className="lp-compare__side">
            <h3>
              On its own
              <small>Only once you allow it</small>
            </h3>
            <ul>
              {ALONE.map((job) => (
                <li key={job.label} data-off={!job.on || undefined}>
                  <span>{job.label}</span>
                  <em aria-hidden="true" className="lp-toggle" data-on={job.on || undefined} />
                  <span className="sr-only">{job.on ? "On" : "Off"}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lp-compare__side lp-compare__side--after">
            <h3>
              Always asks first
              <small>No setting changes this</small>
            </h3>
            <ul>
              {ALWAYS_ASKS.map((line) => (
                <li key={line}>
                  <i>
                    <Lock className="size-3" strokeWidth={3} />
                  </i>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <div className="lp-facts">
          {FACTS.map((fact, i) => (
            <Reveal key={fact.label} className="lp-fact" delay={0.1 + i * 0.1}>
              <p className="lp-fact__top">
                <i aria-hidden="true">
                  <Glass name={fact.icon} size={22} />
                </i>
                <b>{fact.n}</b>
              </p>
              <span>{fact.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Packs: ask for anything, with ready-made ideas as a head start ---- */

const PACKS: { icon: LucideIcon; name: string; text: string; tag: string }[] = [
  { icon: Utensils, name: "Food scan", text: "Photo of your plate, calories logged", tag: "Fitness" },
  { icon: Mic, name: "Interview coach", text: "Practise out loud, get feedback", tag: "Career" },
  { icon: Languages, name: "Live translate", text: "Talk across any language", tag: "Translate" },
  { icon: Plane, name: "Trip planner", text: "Flights, stays and a day-by-day plan", tag: "Travel" },
  { icon: ReceiptText, name: "Bill and subscription radar", text: "Catches charges before they hit", tag: "Money" },
  { icon: ShieldCheck, name: "Scam shield", text: "Flags spam calls and fake texts", tag: "Always on" },
  { icon: GraduationCap, name: "Photo problem solver", text: "Snap homework, learn the steps", tag: "Study" },
  { icon: ShoppingBasket, name: "Grocery list and order", text: "From your fridge to your door", tag: "Grocery" },
];

/**
 * Things people ask in their own words. Each one is handled by a pack on the
 * grid below (`pack` is its place in PACKS) and comes back with one line.
 */
const ASKS: { q: string; a: string; pack: number }[] = [
  { q: "Is this text from my bank real?", a: "Fake. The link goes to a copycat site.", pack: 5 },
  { q: "Plan 4 days in Lisbon in May", a: "Flights, a stay and a day-by-day plan: $1,180.", pack: 3 },
  { q: "How many calories are in this plate?", a: "About 620 calories. Logged to today.", pack: 0 },
  { q: "What am I paying for that I don't use?", a: "3 subscriptions, $41 a month.", pack: 4 },
  { q: "Quiz me for my product manager interview", a: "Ready. First question coming up.", pack: 1 },
  { q: "Order what's missing for the week", a: "12 items in your basket, $58.", pack: 7 },
];
/** For each ask: typing, then sent and working, then the answer. */
const ASK_TIMES = ASKS.flatMap(() => [2700, 1000, 3200]);

/** A few of the categories: enough to show the range and still sit on one line. */
const CATEGORIES = ["Study", "Career", "Fitness", "Translate", "Travel", "Grocery", "Money", "People", "Always on"];

/** A line through the points, turning each corner with a small curve. */
function elbows(points: number[][], r: number) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const a = Math.min(r, Math.hypot(x - px, y - py) / 2);
    const b = Math.min(r, Math.hypot(nx - x, ny - y) / 2);
    const ax = x - Math.sign(x - px) * a;
    const ay = y - Math.sign(y - py) * a;
    const bx = x + Math.sign(nx - x) * b;
    const by = y + Math.sign(ny - y) * b;
    d += ` L${ax} ${ay} Q${x} ${y} ${bx} ${by}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last[0]} ${last[1]}`;
}

export function Packs() {
  const zone = useRef<HTMLDivElement>(null);
  const active = useInView(zone, { amount: 0.4 });
  const phase = usePhase(ASK_TIMES, active);
  const index = Math.floor(phase / 3);
  const ask = ASKS[index];
  const part = phase % 3; // 0 typing, 1 sent, 2 answered
  const typed = useTyped(ask.q, active && part === 0, 34);
  const [line, setLine] = useState<{ d: string; x: number; y: number } | null>(null);

  // Once the answer is in, draw a line from it down to the pack that handled it.
  useLayoutEffect(() => {
    const el = zone.current;
    if (!el || part !== 2) {
      setLine(null);
      return;
    }
    const measure = () => {
      const grid = el.querySelector(".lp-packs");
      const cards = el.querySelectorAll(".lp-pack");
      const from = el.querySelector(".lp-askhero__slot")?.getBoundingClientRect();
      const to = cards[ask.pack]?.getBoundingClientRect();
      const first = cards[0]?.getBoundingClientRect();
      if (!grid || !from || !to || !first) return;
      const box = el.getBoundingClientRect();
      const gap = Number.parseFloat(getComputedStyle(grid).rowGap) || 14;
      const sx = from.left + from.width / 2 - box.left;
      const sy = from.bottom - box.top + 4;
      const ex = to.left + to.width / 2 - box.left;
      const ey = to.top - box.top;

      // Top row: one soft curve. Lower rows: run down the gutter between cards, never across one.
      if (Math.abs(to.top - first.top) < 2) {
        const bend = Math.max(20, (ey - sy) * 0.55);
        setLine({ d: `M${sx} ${sy} C${sx} ${sy + bend} ${ex} ${ey - bend} ${ex} ${ey}`, x: ex, y: ey });
        return;
      }
      const above = (sy + (first.top - box.top)) / 2;
      const gutter = (ex < sx ? to.right + gap / 2 : to.left - gap / 2) - box.left;
      const between = ey - gap / 2;
      setLine({
        d: elbows(
          [
            [sx, sy],
            [sx, above],
            [gutter, above],
            [gutter, between],
            [ex, between],
            [ex, ey],
          ],
          12,
        ),
        x: ex,
        y: ey,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [part, ask.pack]);

  return (
    <section className="lp-section lp-packsec" id="packs">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Ask Slick for anything.\nPacks are a head start."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">
              If your apps and the web can do it, just ask. Packs are 33 ready-made ideas for everyday jobs.
            </p>
          </Reveal>
        </header>

        <div ref={zone} className="lp-packzone">
          <svg aria-hidden="true" className="lp-packzone__line">
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="lp-wire-line" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="#8cb8ff" />
                <stop offset="1" stopColor="#2c68ff" />
              </linearGradient>
            </defs>
            {line ? (
              <g key={index}>
                <motion.path
                  animate={{ pathLength: 1, opacity: 1 }}
                  d={line.d}
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  stroke="#6fa2ff"
                  strokeLinecap="round"
                  strokeWidth="2"
                  transition={{ duration: 0.7, ease: EASE }}
                />
                <motion.circle
                  animate={{ scale: 1, opacity: 1 }}
                  cx={line.x}
                  cy={line.y}
                  fill="#cfe2ff"
                  initial={{ scale: 0, opacity: 0 }}
                  r="4.5"
                  transition={{ duration: 0.3, delay: 0.6, ease: EASE }}
                />
              </g>
            ) : null}
          </svg>

          <Reveal className="lp-askhero">
            <div aria-hidden="true" className="lp-askhero__in">
              <span className="lp-askhero__glow" />
              <div className="lp-askbar lp-askbar--big" data-sent={part > 0 || undefined}>
                <Glass name="assistant" size={26} />
                <span className="lp-askbar__text">
                  {part === 0 ? typed : ask.q}
                  {part === 0 ? <i className="lp-caret" /> : null}
                </span>
                <i className="lp-askbar__mic lp-askbar__send" data-tap={part === 1 || undefined}>
                  <ArrowUp className="size-5" strokeWidth={2.8} />
                </i>
              </div>
              <div className="lp-askhero__slot">
                <AnimatePresence mode="wait">
                  {part === 1 ? (
                    <motion.div
                      key="work"
                      animate={{ opacity: 1, y: 0 }}
                      className="lp-askhero__answer lp-askhero__work"
                      exit={{ opacity: 0 }}
                      initial={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASE }}
                    >
                      <span className="lp-think lp-think--bare">
                        <i />
                        <i />
                        <i />
                      </span>
                      Slick is on it
                    </motion.div>
                  ) : null}
                  {part === 2 ? (
                    <motion.p
                      key={ask.q}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      className="lp-askhero__answer"
                      exit={{ opacity: 0, y: -6 }}
                      initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <i>
                        <Check className="size-3.5" strokeWidth={3.2} />
                      </i>
                      {ask.a}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
            <p className="sr-only">Examples: {ASKS.map((a) => a.q).join(". ")}.</p>
          </Reveal>

          <div className="lp-packs">
            {PACKS.map((pack, i) => (
              <Reveal key={pack.name} className="lp-packcell" delay={(i % 4) * 0.07}>
                <div className="lp-flat lp-pack" data-on={(part === 2 && ask.pack === i) || undefined}>
                  <div className="lp-pack__top">
                    <span className="lp-pack__icon">
                      <pack.icon aria-hidden="true" className="size-5" strokeWidth={2} />
                    </span>
                    <span className="lp-src">{pack.tag}</span>
                  </div>
                  <h3>{pack.name}</h3>
                  <p>{pack.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="lp-cats" delay={0.1}>
          {CATEGORIES.map((c) => (
            <span key={c} className="lp-src">
              {c}
            </span>
          ))}
          <span className="lp-src lp-src--lit">
            Browse all 33 packs
            <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={2.6} />
          </span>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- Apps: everything flows into one hub. Hidden for now: not on the page. ---- */

export function Integrations() {
  const left = APPS.slice(0, 3);
  const right = APPS.slice(3, 6);
  const app = (a: (typeof APPS)[number], i: number) => (
    <div key={a.name} className="lp-app" style={{ "--i": i } as CSSProperties}>
      <span className="lp-app__disc">
        <Logo color="brand" icon={a.icon} size={26} />
      </span>
      <small>{a.name}</small>
    </div>
  );

  return (
    <section className="lp-section" id="apps">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Plugs into the apps\nyou already live in"} />
          <Reveal delay={0.15}>
            <p className="lp-lede">Connect an app in a few taps. Slick starts reading, and your people begin to appear.</p>
          </Reveal>
        </header>
        <Reveal className="lp-hubrow">
          <span aria-hidden="true" className="lp-hubrow__line" />
          <span aria-hidden="true" className="lp-run lp-run--l" />
          <span aria-hidden="true" className="lp-run lp-run--l lp-run--late" />
          <span aria-hidden="true" className="lp-run lp-run--r" />
          <span aria-hidden="true" className="lp-run lp-run--r lp-run--late" />
          <div className="lp-hubrow__apps">{left.map(app)}</div>
          <div aria-hidden="true" className="lp-hub">
            <span className="lp-hub__halo" />
            <span className="lp-hub__ring" />
            <LogoMark size={64} />
          </div>
          <div className="lp-hubrow__apps">{right.map((a, i) => app(a, 2 - i))}</div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- Trust: six promises the product makes ---- */

const PROMISES: { icon: GlassName; title: string; text: string }[] = [
  {
    icon: "phone",
    title: "Your memory lives on your phone",
    text: "Everything Slick learns is stored on your device, encrypted. Not on our servers.",
  },
  {
    icon: "key",
    title: "Only you hold the key",
    text: "Backups are encrypted with a key only you have. We can't read them, even if asked.",
  },
  {
    icon: "eyeOff",
    title: "Never sold. Never used for training.",
    text: "Your data isn't ours to sell, and we don't train AI models on it.",
  },
  {
    icon: "lock",
    title: "AI that stays in your region",
    text: "Requests go to AI models hosted in your region, under your region's privacy laws.",
  },
  {
    icon: "approvals",
    title: "Nothing happens behind your back",
    text: "Payments, messages to new people and anything permanent wait for your OK.",
  },
  {
    icon: "money",
    title: "Fair price where you live",
    text: "Pricing is set for your country, so Slick costs what makes sense locally.",
  },
];

export function Promises() {
  const promise = (p: (typeof PROMISES)[number], i: number) => (
    <Reveal key={p.title} className="lp-flat lp-vow" delay={i * 0.1}>
      <span className="lp-vow__icon">
        <Glass name={p.icon} size={24} />
      </span>
      <div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
      </div>
    </Reveal>
  );

  return (
    <section className="lp-section" id="privacy">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Your life is yours.\nNot ours."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">We built SlickMemory so we never have to own your data. That is the whole point.</p>
          </Reveal>
        </header>
        <div className="lp-vault">
          <div className="lp-vault__col">{PROMISES.slice(0, 3).map(promise)}</div>
          <Reveal className="lp-vault__mid">
            <div aria-hidden="true" className="lp-hub lp-hub--big">
              <span className="lp-hub__halo" />
              <span className="lp-hub__ring" />
              <span className="lp-vault__lock">
                <Glass name="lock" size={50} tone="mono" />
              </span>
            </div>
            <p>
              <b>Only on this phone</b>
              Encrypted, with a key only you hold
            </p>
          </Reveal>
          <div className="lp-vault__col">{PROMISES.slice(3).map(promise)}</div>
        </div>
        <Reveal className="lp-after" delay={0.1}>
          <Link className="lp-textlink" to="/security">
            How we protect you
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
