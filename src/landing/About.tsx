import type { MotionValue } from "motion/react";

import { useRef } from "react";

import { ArrowRight, Check, X } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router";

import { LogoMark } from "../screens/auth/parts.tsx";
import type { GlassName } from "../screens/home/icons.tsx";
import { Glass } from "../screens/home/icons.tsx";
import { APPS, Logo } from "./brands.tsx";
import { Reveal, Words } from "./fx.tsx";
import { PROMISES } from "./More.tsx";
import { Page, Pick, useVersion } from "./Page.tsx";
import { GetSlick } from "./Waitlist.tsx";

/**
 * /about: why SlickMem exists, what it believes, how it treats your data,
 * who is behind it and how to reach them.
 *
 * THREE VERSIONS TO CHOOSE FROM (switch with the pill at the bottom, or ?v=1..3).
 * The words are the same; the way the story is told changes:
 *   1. Manifesto: the story in large type that lights up as you read down.
 *   2. Gathering: your apps drift in from all sides and gather into Slick.
 *   3. Two halves: life without a secretary, dark, beside life with Slick, lit.
 * Once one is chosen, delete the other two and the picker.
 *
 * Nothing here is invented. The story is the product's own reasoning. The
 * company's name, people, photos and contact email are not known yet, so they
 * show as dashed "To be completed" notes, the same way the legal pages do.
 */

const TITLE = "Everyone deserves\na secretary.";
const LEDE =
  "For a long time, only a few people had someone to remember everything, chase the small things and get the work ready. SlickMem is that help for the rest of us.";

const STORY = [
  "Your life runs on a dozen apps. The bill is in your inbox, the plan is in a chat, the ticket is in a folder you forgot.",
  "Nothing connects them, so you do. You remember, you chase, you copy things from one place to another.",
  "Chat assistants did not change that. They wait for a question, and they forget you when you close the tab.",
  "We think help should work like a good secretary. It knows your life, it turns up with the work done, and it never acts without your yes.",
];

const WHAT =
  "Slick reads the apps you choose, builds one memory of your life and gets things ready: the reply drafted, the bill lined up, the table found. You approve, and Slick does it.";

const BELIEFS: { icon: GlassName; title: string; text: string }[] = [
  {
    icon: "memory",
    title: "Remember, so you don't have to",
    text: "One memory of your people, bills, plans and papers, built from the apps you choose.",
  },
  {
    icon: "bolt",
    title: "Turn up with the work done",
    text: "The reply drafted, the bill lined up, the table found. Ready before you think to ask.",
  },
  {
    icon: "approvals",
    title: "You make the last call",
    text: "Nothing is sent, paid or booked until you say yes. That part is not up for debate.",
  },
];

/** The same four chores, without a secretary and with Slick. Kept the same length so the halves match. */
const PAIRS = [
  ["You remember the lease date yourself.", "Slick reminds you before the notice date."],
  ["You dig the bill out of your inbox.", "Slick lines it up. You approve the payment."],
  ["You copy the flight into your calendar.", "Slick already added it from the email."],
  ["You forget to reply about dinner.", "Slick drafts the reply. You tap send."],
];

const VERSIONS = ["Manifesto", "Gathering", "Two halves"];

/* ---- Pieces all three versions share ---- */

function Todo({ children }: { children: string }) {
  return (
    <p className="lp-todo ab__todo">
      <b>To be completed</b>
      {children}
    </p>
  );
}

function HowLink() {
  return (
    <Link className="lp-pill-link" to="/#how">
      See how it works
      <ArrowRight className="size-4" strokeWidth={2.4} />
    </Link>
  );
}

function Beliefs({ look }: { look: "rows" | "cards" | "cols" }) {
  return (
    <section className="ab__sec">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Three things we\nwill not bend on."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">{WHAT}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <HowLink />
          </Reveal>
        </header>
        <ol className={`ab__beliefs ab__beliefs--${look}`}>
          {BELIEFS.map((b, i) => (
            <li key={b.title}>
              <Reveal className={look === "cards" ? "lp-card ab__belief" : "ab__belief"} delay={i * 0.1}>
                {look === "cards" ? (
                  <span className="ab__beliefIcon">
                    <Glass name={b.icon} size={30} />
                  </span>
                ) : (
                  <i aria-hidden="true">{i + 1}</i>
                )}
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

function Vows() {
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
        <ul className="ab__vows">
          {PROMISES.slice(0, 4).map((p, i) => (
            <li key={p.title}>
              <Reveal className="lp-flat ab__vow" delay={i * 0.08}>
                <span className="lp-vow__icon">
                  <Glass name={p.icon} size={24} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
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

function People() {
  return (
    <section className="ab__sec">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text="The people behind SlickMem" />
        </header>
        <Reveal className="ab__people">
          <Todo>
            The company name, the people behind SlickMem and a real photo of each. Nothing is shown here until the
            company supplies it.
          </Todo>
        </Reveal>
      </div>
    </section>
  );
}

function Reach() {
  return (
    <section className="ab__sec ab__sec--last">
      <div className="lp-wrap">
        <Reveal className="lp-card ab__reach">
          <Words className="lp-h2" text="Slick is almost ready." />
          <p className="lp-lede">
            Join the waitlist and we&apos;ll tell you the day it opens. One message, nothing else.
          </p>
          <div className="ab__reachForm">
            <GetSlick />
          </div>
          <Todo>A contact email, so people can write to the team.</Todo>
        </Reveal>
      </div>
    </section>
  );
}

/** The belief, large, for the versions that do not already tell the whole story in type. */
function Say() {
  return (
    <section className="ab__sec ab__say">
      <div className="lp-wrap">
        <Words className="ab__sayBig" text={STORY[3]} />
        <Reveal delay={0.2}>
          <p className="lp-lede">{STORY[2]}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- 1. Manifesto: the story lights up as you read down ---- */

function LitWord({ p, from, to, children }: { p: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(p, [from, to], [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function One() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.55"] });
  const total = STORY.join(" ").split(" ").length;
  let n = 0;

  return (
    <>
      <section className="ab__hero">
        <span aria-hidden="true" className="jn__glow" />
        <div className="lp-wrap ab__heroIn">
          <Words now as="h1" className="lp-h1" text={TITLE} />
          <Reveal delay={0.25}>
            <p className="lp-lede">{LEDE}</p>
          </Reveal>
        </div>
      </section>
      <section className="ab1__story">
        <div ref={ref} className="lp-wrap ab1__text">
          {STORY.map((par) => (
            <p key={par}>
              {par.split(" ").map((w) => {
                const i = n++;
                return (
                  <LitWord key={i} from={i / total} p={scrollYProgress} to={Math.min(1, (i + 5) / total)}>
                    {w}
                  </LitWord>
                );
              })}
            </p>
          ))}
        </div>
      </section>
      <Beliefs look="rows" />
    </>
  );
}

/* ---- 2. Gathering: the apps drift in and gather into Slick ---- */

/** Where each app starts, from the middle of the scene: across (vw), down (vh), tilt (deg). */
const SPOTS = [
  [-40, -14, -9],
  [-29, 6, 6],
  [-41, 20, -5],
  [-19, -19, 8],
  [-16, 18, -7],
  [40, -16, 7],
  [30, 4, -6],
  [41, 18, 9],
  [20, -20, -8],
  [17, 16, 5],
];

function Tile({ index, p }: { index: number; p: MotionValue<number> }) {
  const [dx, dy, tilt] = SPOTS[index];
  const start = 0.08 + index * 0.018;
  const end = start + 0.5;
  const x = useTransform(p, [start, end], [`${dx}vw`, "0vw"]);
  const y = useTransform(p, [start, end], [`${dy}vh`, "0vh"]);
  const scale = useTransform(p, [start, end], [1, 0.3]);
  const rotate = useTransform(p, [start, end], [tilt, 0]);
  const opacity = useTransform(p, [end - 0.14, end], [1, 0]);

  return (
    <motion.span className="ab2__tile" style={{ x, y, scale, rotate, opacity }}>
      <Logo color="brand" icon={APPS[index].icon} size={26} />
    </motion.span>
  );
}

function Two() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const orb = useTransform(p, [0, 0.62, 0.8, 1], [0.72, 0.9, 1.22, 1.12]);
  const halo = useTransform(p, [0, 0.6, 0.8], [0.25, 0.5, 1]);
  const before = useTransform(p, [0, 0.42, 0.56], [1, 1, 0]);
  const after = useTransform(p, [0.6, 0.74], [0, 1]);

  return (
    <>
      <section ref={ref} className="ab2__scene" data-still={still || undefined}>
        <div className="ab2__stick">
          <span aria-hidden="true" className="jn__glow" />
          <div className="lp-wrap ab2__head">
            <Words now as="h1" className="lp-h1" text={TITLE} />
          </div>
          <div aria-hidden="true" className="ab2__space">
            {SPOTS.map((_, i) => (
              <Tile key={APPS[i].name} index={i} p={p} />
            ))}
            <motion.span className="ab2__orb" style={{ scale: orb }}>
              <motion.span className="ab2__halo" style={{ opacity: halo }} />
              <LogoMark size={128} />
            </motion.span>
          </div>
          <div className="lp-wrap ab2__caps">
            <motion.p style={{ opacity: before }}>
              {STORY[0].split(". ")[0]}. Nothing connects them, so you do.
            </motion.p>
            <motion.p style={{ opacity: after }}>
              Slick reads the ones you choose and holds them in one memory.
            </motion.p>
          </div>
        </div>
      </section>
      <Say />
      <Beliefs look="cards" />
    </>
  );
}

/* ---- 3. Two halves: without a secretary, and with Slick ---- */

function Three() {
  return (
    <>
      <section className="ab__hero ab3__hero">
        <span aria-hidden="true" className="lp-legal__glow" />
        <div className="lp-wrap ab3__heroIn">
          <Words now as="h1" className="lp-h1" text={TITLE} />
          <Reveal delay={0.25}>
            <p className="lp-lede">{LEDE}</p>
          </Reveal>
        </div>
      </section>
      <section className="ab3__pairSec">
        <div className="lp-wrap">
          <Reveal className="ab3__pair" y={40}>
            <span aria-hidden="true" className="ab3__light" />
            <span aria-hidden="true" className="ab3__hinge">
              <LogoMark size={60} />
            </span>
            <h2 className="ab3__off">Without a secretary</h2>
            <h2 className="ab3__on">With Slick</h2>
            {PAIRS.map(([off, on]) => (
              <div key={off} className="ab3__row">
                <p className="ab3__off">
                  <i aria-hidden="true">
                    <X className="size-3.5" strokeWidth={3} />
                  </i>
                  {off}
                </p>
                <p className="ab3__on">
                  <i aria-hidden="true">
                    <Check className="size-3.5" strokeWidth={3.4} />
                  </i>
                  {on}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <Say />
      <Beliefs look="cols" />
    </>
  );
}

export function About() {
  const [version, setVersion] = useVersion(VERSIONS.length);

  return (
    <Page className="lp-about" title="About · SlickMem">
      {version === 1 ? <One key="1" /> : version === 2 ? <Two key="2" /> : <Three key="3" />}
      <Vows />
      <People />
      <Reach />
      <Pick names={VERSIONS} value={version} onChange={setVersion} />
    </Page>
  );
}
