import type { CSSProperties } from "react";

import { useRef } from "react";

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
/** Typing speed, in milliseconds a letter. */
const ASK_SPEED = 34;
/** For each ask: typing (as long as the words take), then sent and working, then the answer. */
const ASK_TIMES = ASKS.flatMap((ask) => [ask.q.length * ASK_SPEED + 260, 800, 3200]);

/** A few of the categories: enough to show the range and still sit on one line. */
const CATEGORIES = ["Study", "Career", "Fitness", "Translate", "Travel", "Grocery", "Money", "People", "Always on"];

export function Packs() {
  const zone = useRef<HTMLDivElement>(null);
  const active = useInView(zone, { amount: 0.4 });
  const phase = usePhase(ASK_TIMES, active);
  const ask = ASKS[Math.floor(phase / 3)];
  const part = phase % 3; // 0 typing, 1 sent, 2 answered
  const typed = useTyped(ask.q, active && part === 0, ASK_SPEED);
  return (
    <section className="lp-section lp-packsec" id="packs">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Ask Slick for anything.\nPacks are a head start."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">
              If your apps and the web can do it, just ask. Packs are 62 ready-made ideas for everyday jobs.
            </p>
          </Reveal>
        </header>

        <div ref={zone} className="lp-packzone">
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
            Browse all 62 packs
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

/* ---- Trust: six promises the product makes, three each side of the lock ---- */

export const PROMISES: { icon: GlassName; title: string; text: string }[] = [
  {
    icon: "lock",
    title: "Encrypted",
    text: "On its way to us and while it is stored. Nobody can read it in between.",
  },
  {
    icon: "money",
    title: "Never sold",
    text: "No ads, ever. Your data is not our product.",
  },
  {
    icon: "eyeOff",
    title: "Never used to train AI",
    text: "Not our models, and not anyone else's.",
  },
  {
    icon: "remove",
    title: "Delete anytime",
    text: "Everything Slick knows about you, gone in one tap.",
  },
  {
    icon: "assistant",
    title: "Your choice of AI",
    text: "Pick the model Slick uses, by preference, budget or local law.",
  },
  {
    icon: "earth",
    title: "A fair price where you live",
    text: "Pricing is set by region, so Pro makes sense in your country.",
  },
];

/** The privacy promises sit in the top two rows; the last row is the two about choice. */
const LEFT = [PROMISES[0], PROMISES[1], PROMISES[4]];
const RIGHT = [PROMISES[2], PROMISES[3], PROMISES[5]];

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
            <p className="lp-lede">Your memory is stored encrypted on our servers, so it follows you to any phone. Only Slick reads it, and only to help you.</p>
          </Reveal>
        </header>
        <div className="lp-vault">
          <div className="lp-vault__col">{LEFT.map(promise)}</div>
          <Reveal className="lp-vault__mid">
            <div aria-hidden="true" className="lp-hub lp-hub--big">
              <span className="lp-hub__halo" />
              <span className="lp-vault__lock">
                <Glass name="lock" size={50} tone="mono" />
              </span>
            </div>
            <p>
              <b>Yours on any phone</b>
              Encrypted, and only Slick reads it
            </p>
          </Reveal>
          <div className="lp-vault__col">{RIGHT.map((p, i) => promise(p, i + LEFT.length))}</div>
        </div>
        <Reveal className="lp-vault__more" delay={0.1}>
          <Link className="lp-pill-link" to="/privacy">
            Read our Privacy Policy
            <ArrowRight className="size-4" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
