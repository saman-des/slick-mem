import type { CSSProperties } from "react";

import { useRef } from "react";

import {
  GraduationCap,
  Languages,
  Lock,
  ArrowRight,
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

/** Things people ask in their own words, each with the one line Slick comes back with. */
const ASKS = [
  { q: "Find a pediatrician near me who takes my insurance", a: "3 found nearby. 2 take your plan." },
  { q: "Compare these two leases", a: "Lease B is $140 cheaper a month." },
  { q: "Plan Mom's 60th under $500", a: "Plan ready: dinner for 8, $460." },
  { q: "Why did my electric bill go up?", a: "A new rate from March 1, plus 12% more use." },
];
const ASK_TIMES = ASKS.flatMap(() => [3000, 2600]);

/** The centrepiece of the Packs section: one large ask bar that types a request and gets an answer. */
function AskHero() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { amount: 0.5 });
  const phase = usePhase(ASK_TIMES, active);
  const ask = ASKS[Math.floor(phase / 2)];
  const typing = phase % 2 === 0;
  const typed = useTyped(ask.q, active && typing, 34);

  return (
    <Reveal className="lp-askhero">
      <div ref={ref} aria-hidden="true" className="lp-askhero__in">
        <span className="lp-askhero__glow" />
        <svg className="lp-askhero__rings" fill="none" viewBox="0 0 1200 320">
          <ellipse cx="600" cy="160" rx="560" ry="120" stroke="rgb(255 255 255 / 0.1)" />
          <ellipse cx="600" cy="160" rx="400" ry="78" stroke="rgb(255 255 255 / 0.17)" strokeDasharray="2 7" strokeLinecap="round" />
        </svg>
        <div className="lp-askbar lp-askbar--big">
          <Glass name="assistant" size={26} />
          <span className="lp-askbar__text">
            {typing ? typed : ask.q}
            {typing ? <i className="lp-caret" /> : null}
          </span>
          <i className="lp-askbar__mic">
            <Glass name="mic" size={20} tone="mono" />
          </i>
        </div>
        <div className="lp-askhero__slot">
          <AnimatePresence mode="wait">
            {typing ? null : (
              <motion.p
                key={ask.q}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="lp-askhero__answer"
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <i>
                  <Check className="size-3.5" strokeWidth={3.2} />
                </i>
                {ask.a}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="sr-only">Examples: {ASKS.map((a) => a.q).join(". ")}.</p>
    </Reveal>
  );
}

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

const CATEGORIES = [
  "Study",
  "Career",
  "Fitness",
  "Translate",
  "Travel",
  "Commute",
  "Order online",
  "Grocery",
  "Photos",
  "Money",
  "Life admin",
  "People",
  "Always on",
];

export function Packs() {
  return (
    <section className="lp-section" id="packs">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Ask Slick for anything.\nPacks are a head start."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">
              There is no list of what Slick can do. If it can be done with your apps and the web, just ask. Packs are
              33 ready-made ideas for everyday jobs, tuned to work well from day one.
            </p>
          </Reveal>
        </header>
      </div>

      <div className="lp-wrap">
        <AskHero />
      </div>

      <div className="lp-wrap">
        <div className="lp-packs">
          {PACKS.map((pack, i) => (
            <Reveal key={pack.name} className="lp-flat lp-pack" delay={(i % 4) * 0.07}>
              <div className="lp-pack__top">
                <span className="lp-pack__icon">
                  <pack.icon aria-hidden="true" className="size-5" strokeWidth={2} />
                </span>
                <span className="lp-src">{pack.tag}</span>
              </div>
              <h3>{pack.name}</h3>
              <p>{pack.text}</p>
            </Reveal>
          ))}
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
