import type { MotionValue } from "motion/react";

import { useRef } from "react";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router";

import { Silk } from "../screens/auth/art.tsx";
import { LogoMark } from "../screens/auth/parts.tsx";
import { Glass } from "../screens/home/icons.tsx";
import type { LogoName } from "../screens/setup/logos.tsx";
import { AppLogo } from "../screens/setup/logos.tsx";
import { Reveal, Words } from "./fx.tsx";
import { Beacon } from "./Join.tsx";
import { PROMISES } from "./More.tsx";
import { Page } from "./Page.tsx";
import { GetSlick } from "./Waitlist.tsx";

/**
 * /about: why SlickMem exists, what it will not bend on, how it treats your
 * data, and the waitlist.
 *
 * Four parts, each with its own idea:
 *   1. Gathering: your apps drift in from all sides and gather into Slick as you scroll.
 *   2. Three things we will not bend on: three lit numerals.
 *   3. The vault: a lock at the centre of two orbits, the four promises pinned to the ring.
 *   4. The waitlist, on moving silk.
 *
 * Nothing here is invented. The story is the product's own reasoning. The
 * company's name, people and photos are not known yet, so the "people" part
 * is built but switched off (SHOW_PEOPLE) until the company supplies them.
 */

const SHOW_PEOPLE = false;

const TITLE = "Everyone deserves\na secretary.";

const BEFORE = "Your life runs on a dozen apps. Nothing connects them, so you do.";
const AFTER = "Slick reads the ones you choose and holds them in one memory.";

const WHAT =
  "Slick reads the apps you choose, builds one memory of your life and gets things ready: the reply drafted, the bill lined up, the table found. You approve, and Slick does it.";

const BELIEFS = [
  {
    title: "Remember, so you don't have to",
    text: "One memory of your people, bills, plans and papers, built from the apps you choose.",
  },
  {
    title: "Turn up with the work done",
    text: "The reply drafted, the bill lined up, the table found. Ready before you think to ask.",
  },
  {
    title: "You make the last call",
    text: "Nothing is sent, paid or booked until you say yes. That part is not up for debate.",
  },
];

/* ---- 1. Gathering: the apps drift in and gather into Slick ---- */

/** The real logos (see screens/setup/logos.tsx), and where each starts from the middle: across (vw), down (vh), tilt (deg). */
const APPS: { logo: LogoName; at: [number, number, number] }[] = [
  { logo: "gmail", at: [-40, -14, -9] },
  { logo: "whatsapp", at: [-29, 6, 6] },
  { logo: "googleCalendar", at: [-41, 20, -5] },
  { logo: "googleDrive", at: [-19, -19, 8] },
  { logo: "slack", at: [-16, 18, -7] },
  { logo: "notion", at: [40, -16, 7] },
  { logo: "messenger", at: [30, 4, -6] },
  { logo: "outlook", at: [41, 18, 9] },
  { logo: "dropbox", at: [20, -20, -8] },
  { logo: "imessage", at: [17, 16, 5] },
];

function Tile({ index, p }: { index: number; p: MotionValue<number> }) {
  const [dx, dy, tilt] = APPS[index].at;
  const start = 0.08 + index * 0.018;
  const end = start + 0.5;
  const x = useTransform(p, [start, end], [`${dx}vw`, "0vw"]);
  const y = useTransform(p, [start, end], [`${dy}vh`, "0vh"]);
  const scale = useTransform(p, [start, end], [1, 0.3]);
  const rotate = useTransform(p, [start, end], [tilt, 0]);
  const opacity = useTransform(p, [end - 0.14, end], [1, 0]);

  return (
    <motion.span className="ab2__tile" style={{ x, y, scale, rotate, opacity }}>
      {/* Each one bobs gently on its own beat, so the scene is alive before you scroll. */}
      <span
        className="ab2__bob"
        style={{ animationDelay: `${-index * 0.83}s`, animationDuration: `${5.2 + (index % 4) * 0.7}s` }}
      >
        <AppLogo name={APPS[index].logo} size={30} />
      </span>
    </motion.span>
  );
}

function Gathering() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const orb = useTransform(p, [0, 0.62, 0.8, 1], [0.72, 0.9, 1.22, 1.12]);
  const halo = useTransform(p, [0, 0.6, 0.8], [0.25, 0.5, 1]);
  const before = useTransform(p, [0, 0.42, 0.56], [1, 1, 0]);
  const after = useTransform(p, [0.6, 0.74], [0, 1]);

  return (
    <section ref={ref} className="ab2__scene" data-still={still || undefined}>
      <div className="ab2__stick">
        <span aria-hidden="true" className="jn__glow" />
        <div className="lp-wrap ab2__head">
          <Words now as="h1" className="lp-h1" text={TITLE} />
        </div>
        <div aria-hidden="true" className="ab2__space">
          {APPS.map((app, i) => (
            <Tile key={app.logo} index={i} p={p} />
          ))}
          <motion.span className="ab2__orb" style={{ scale: orb }}>
            <motion.span className="ab2__halo" style={{ opacity: halo }} />
            <LogoMark size={128} />
          </motion.span>
        </div>
        <div className="lp-wrap ab2__caps">
          <motion.p style={{ opacity: before }}>{BEFORE}</motion.p>
          <motion.p style={{ opacity: after }}>{AFTER}</motion.p>
        </div>
      </div>
    </section>
  );
}

/* ---- 2. Three things we will not bend on ---- */

function Beliefs() {
  return (
    <section className="ab__sec ab__beliefSec">
      <span aria-hidden="true" className="ab__pool" />
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Three things we\nwill not bend on."} />
          <Reveal delay={0.15}>
            <p className="lp-lede ab__what">{WHAT}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link className="lp-pill-link" to="/#how">
              See how it works
              <ArrowRight className="size-4" strokeWidth={2.4} />
            </Link>
          </Reveal>
        </header>
        <ol className="ab__beliefs">
          {BELIEFS.map((b, i) => (
            <li key={b.title}>
              <Reveal className="ab__belief" delay={i * 0.12}>
                <i aria-hidden="true">{i + 1}</i>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---- 3. The vault: the four promises pinned to an orbit around a lock ---- */

function Vault() {
  return (
    <section className="ab__sec">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"A memory this personal\nhas to be yours."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">
              Your memory is stored encrypted, so it follows you to any phone. Only Slick reads it, and only to help
              you.
            </p>
          </Reveal>
        </header>
        <Reveal className="ab__vault" y={40}>
          <span aria-hidden="true" className="ab__vaultArt">
            <span className="ab__vaultGlow" />
            <svg className="ab__rings" fill="none" viewBox="0 0 1100 480">
              <ellipse
                cx="550"
                cy="240"
                rx="520"
                ry="232"
                stroke="rgb(255 255 255 / 0.13)"
                strokeDasharray="2 9"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
              <ellipse cx="550" cy="240" rx="330" ry="150" stroke="url(#ab-ring)" strokeWidth="1.5" />
              <defs>
                <linearGradient id="ab-ring" x1="0" x2="1" y1="0" y2="0">
                  <stop stopColor="#8cb8ff" stopOpacity="0.15" />
                  <stop offset="0.5" stopColor="#8cb8ff" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#8cb8ff" stopOpacity="0.15" />
                </linearGradient>
              </defs>
            </svg>
            <span className="ab__core">
              <span className="lp-vault__lock">
                <Glass name="lock" size={50} tone="mono" />
              </span>
            </span>
          </span>
          <ul className="ab__vows">
            {PROMISES.slice(0, 4).map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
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

/* ---- The people behind SlickMem: built, but hidden until the company supplies names and real photos ---- */

function People() {
  return (
    <section className="ab__sec">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text="The people behind SlickMem" />
        </header>
        <Reveal className="ab__people">
          <p className="ab__todo">
            <b>To be completed</b>
            The company name, the people behind SlickMem and a real photo of each.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- 4. The waitlist, on moving silk ---- */

function Reach() {
  return (
    <section className="ab__sec ab__sec--last">
      <div className="lp-wrap">
        <Reveal className="ab__reach" y={36}>
          <span aria-hidden="true" className="ab__reachArt">
            <Silk dim={0.95} speed={0.4} />
            <span className="ab__reachShade" />
            <span className="sm-grain" />
          </span>
          <Beacon size={84} />
          <Words className="lp-h2" text="Slick is almost ready." />
          <p className="lp-lede">
            Join the waitlist and we&apos;ll tell you the day it opens. One message, nothing else.
          </p>
          <div className="ab__reachForm">
            <GetSlick />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Page className="lp-about" title="About · SlickMem">
      <Gathering />
      <Beliefs />
      <Vault />
      {SHOW_PEOPLE ? <People /> : null}
      <Reach />
    </Page>
  );
}
