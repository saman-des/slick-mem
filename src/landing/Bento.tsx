import type { ReactNode } from "react";

import { useEffect, useRef, useState } from "react";

import { Check } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { type SimpleIcon, siGmail, siGooglecalendar, siWhatsapp } from "simple-icons";

import { LogoMark } from "../screens/auth/parts.tsx";
import { people } from "../screens/home/data.ts";
import { Glass } from "../screens/home/icons.tsx";
import { Disc } from "../screens/home/parts.tsx";
import { Logo } from "./brands.tsx";
import { EASE, Reveal, Words, usePhase, useTyped } from "./fx.tsx";

/**
 * "Features": four cards, each with a small piece of the app playing on a loop.
 * The loops only run while the card is on screen. They are pictures of the
 * app, not controls, so they are hidden from screen readers and the text
 * under each one says what it shows.
 *
 *   1. Say it once       a short request, and Slick fills in what it already knows
 *   2. One memory        one person, facts gathered from every app
 *   3. Lock screen       approve without opening the app
 *   4. The week          what Slick gave back
 */

/* ---- 1. Say it once: Slick fills in the rest ---- */

const SAY = "Dinner with JT, Friday";
const SAY_FACTS: { icon: SimpleIcon; text: string; from: string }[] = [
  { icon: siGmail, text: "JT's office is at 2nd & Market", from: "email signature" },
  { icon: siGooglecalendar, text: "You're both free at 7:30", from: "calendars" },
  { icon: siWhatsapp, text: "JT loved Thai last time", from: "WhatsApp, Sept" },
];
const SAY_TIMES = [2400, 800, 3600, 2400] as const;

function SayDemo({ active }: { active: boolean }) {
  const phase = usePhase(SAY_TIMES, active);
  const typed = useTyped(SAY, active && phase === 0, 46);
  const booked = phase === 3;

  return (
    <div className="lp-ask">
      <div className="lp-askbar">
        <Glass name="assistant" size={20} />
        <span className="lp-askbar__text">
          {phase === 0 ? typed : SAY}
          {phase === 0 ? <i className="lp-caret" /> : null}
        </span>
        <i className="lp-askbar__mic">
          <Glass name="mic" size={18} tone="mono" />
        </i>
      </div>
      <div className="lp-answer-slot lp-say">
        <AnimatePresence mode="wait">
          {phase === 1 ? (
            <motion.div key="think" animate={{ opacity: 1 }} className="lp-think" exit={{ opacity: 0 }} initial={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <i />
              <i />
              <i />
            </motion.div>
          ) : null}
          {phase >= 2 ? (
            <motion.div
              key="answer"
              animate={{ opacity: 1, y: 0 }}
              className="lp-answer"
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <ul className="lp-say__facts">
                {SAY_FACTS.map((f, i) => (
                  <motion.li
                    key={f.text}
                    animate={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.4, delay: 0.25 + i * 0.45, ease: EASE }}
                  >
                    <Logo color="brand" icon={f.icon} size={13} />
                    <span>{f.text}</span>
                    <small>{f.from}</small>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="lp-say__pick"
                initial={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.4, delay: 1.7, ease: EASE }}
              >
                <span className="lp-row__text">
                  <b>Kin Khao</b>
                  <span>Thai · 6 min walk · $$</span>
                </span>
                {booked ? (
                  <span className="lp-sent">
                    <i>
                      <Check className="size-3.5" strokeWidth={3.2} />
                    </i>
                    Booked
                  </span>
                ) : (
                  <span className="lp-mini lp-mini--primary" data-ready>
                    Book
                  </span>
                )}
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---- 2. One memory: one person, facts from every app ---- */

const JT = people[0];
const JT_FACTS: { id: string; icon: SimpleIcon; fact: string; from: string }[] = [
  { id: "owes", icon: siWhatsapp, fact: "Owes you $40", from: "Ski trip · WhatsApp" },
  { id: "bday", icon: siGooglecalendar, fact: "Birthday March 12", from: "Calendar" },
  { id: "open", icon: siGmail, fact: "Waiting on the Q4 deck", from: "Work email · Gmail" },
  { id: "likes", icon: siWhatsapp, fact: "Likes Thai and climbing", from: "WhatsApp, Sept" },
];
const JT_TIMES = JT_FACTS.map(() => 2400);

function MemoryDemo({ active }: { active: boolean }) {
  const step = usePhase(JT_TIMES, active);
  const rows = [0, 1, 2].map((k) => JT_FACTS[(step + k) % JT_FACTS.length]);

  return (
    <div className="lp-mem">
      <div className="lp-mem__who">
        <Disc initials={JT.initials} name="Jordan Tate" photo={JT.photo} size={46} tone={JT.tone} />
        <span className="lp-row__text">
          <b>Jordan Tate</b>
          <span>Work friend · talked 2 days ago</span>
        </span>
      </div>
      <div className="lp-stack lp-mem__stack">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((f, k) => (
            <motion.div
              key={f.id}
              layout
              animate={{ opacity: 1 - k * 0.32, y: 0, scale: 1 - k * 0.035 }}
              className="lp-row"
              data-top={k === 0 || undefined}
              exit={{ opacity: 0, y: -26, scale: 0.94 }}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <span className="lp-row__logo">
                <Logo color="brand" icon={f.icon} size={17} />
              </span>
              <span className="lp-row__text">
                <b>{f.fact}</b>
                <span>{f.from}</span>
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---- 3. Lock screen: Slick works, waits, and one tap confirms ---- */

const LOCK_TIMES = [2200, 1700, 450, 2800] as const;

function LockDemo({ active }: { active: boolean }) {
  const phase = usePhase(LOCK_TIMES, active);
  const working = phase === 0;
  const done = phase === 3;

  return (
    <div className="lp-lock">
      <p className="lp-lock__time">9:41</p>
      <p className="lp-lock__date">Thursday, December 3</p>
      <div className="lp-draft" data-sent={done || undefined}>
        <div className="lp-draft__head">
          <LogoMark size={34} />
          <span>
            <b>Slick · Dinner with JT</b>
            <small>{working ? "Booking dinner · 1 step left" : done ? "Done" : "Ready for you"}</small>
          </span>
        </div>
        <p className="lp-draft__body">Kin Khao, Fri 7:30 PM, table for 2. JT gets an invite.</p>
        <div className="lp-draft__foot">
          <AnimatePresence initial={false} mode="wait">
            {working ? (
              <motion.span key="work" animate={{ opacity: 1 }} className="lp-think lp-think--bare" exit={{ opacity: 0 }} initial={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <i />
                <i />
                <i />
              </motion.span>
            ) : done ? (
              <motion.span
                key="done"
                animate={{ opacity: 1, y: 0 }}
                className="lp-sent"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <i>
                  <Check className="size-3.5" strokeWidth={3.2} />
                </i>
                Booked, without opening the app
              </motion.span>
            ) : (
              <motion.span key="ask" animate={{ opacity: 1 }} className="lp-draft__btns" exit={{ opacity: 0 }} initial={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <span className="lp-mini lp-mini--primary" data-ready={phase === 1 || undefined} data-tap={phase === 2 || undefined}>
                  Confirm
                </span>
                <span className="lp-mini">Change</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---- 4. The week: what Slick gave back ---- */

/** Counts up to `to` while the card is on screen. */
function useCount(to: number, active: boolean) {
  const still = useReducedMotion();
  const [n, setN] = useState(0);
  const ran = useRef(false);

  useEffect(() => {
    if (!active || ran.current) return;
    ran.current = true;
    if (still) {
      setN(to);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setN(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, still, to]);

  return n;
}

function WeekDemo({ active }: { active: boolean }) {
  const minutes = useCount(400, active);
  const handled = useCount(112, active);
  const saved = useCount(63, active);
  const calls = useCount(9, active);

  return (
    <div className="lp-week">
      <div className="lp-week__lead">
        <small>Example week</small>
        <b className="tabular">
          {Math.floor(minutes / 60)}h {String(minutes % 60).padStart(2, "0")}m
        </b>
        <span>back in your life</span>
      </div>
      <ul className="lp-week__stats">
        <li>
          <b className="tabular">{handled}</b>
          <span>things handled</span>
        </li>
        <li>
          <b className="tabular">${saved}</b>
          <span>saved on bills and trials</span>
        </li>
        <li>
          <b className="tabular">{calls}</b>
          <span>spam calls blocked</span>
        </li>
        <li>
          <b>2 of 3</b>
          <span>goals on track</span>
        </li>
      </ul>
    </div>
  );
}

/* ---- The grid ---- */

function Card({
  span,
  title,
  text,
  delay,
  children,
}: {
  span: 5 | 7;
  title: string;
  text: string;
  delay: number;
  children: (active: boolean) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { amount: 0.35 });

  return (
    <Reveal className={`lp-card lp-span-${span}`} delay={delay}>
      <div ref={ref} aria-hidden="true" className="lp-card__demo">
        {children(active)}
      </div>
      <div className="lp-card__text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </Reveal>
  );
}

export function Bento() {
  return (
    <section className="lp-section" id="features">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Slick does the legwork.\nYou make the last call."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">It already knows your people, your plans and your apps, so a few words are enough.</p>
          </Reveal>
        </header>
        <div className="lp-bento">
          <Card
            delay={0}
            span={7}
            text="Hold the orb and talk, or just type. Slick already knows where JT works, when you're both free and what he likes, so you only make the last choice."
            title="Say it once. Slick fills in the rest."
          >
            {(active) => <SayDemo active={active} />}
          </Card>
          <Card
            delay={0.1}
            span={5}
            text="Slick connects the same person across your email, chats, contacts and notes, and shows where every fact came from."
            title="One memory for your whole life"
          >
            {(active) => <MemoryDemo active={active} />}
          </Card>
          <Card
            delay={0}
            span={5}
            text="You see each step while Slick works. When it's ready it waits for you: tap Confirm and it's done."
            title="Approve from your lock screen"
          >
            {(active) => <LockDemo active={active} />}
          </Card>
          <Card
            delay={0.1}
            span={7}
            text="Every Sunday, one card with the time and money Slick saved you. Nothing private on it, so you can share it. Figures show an example week."
            title="See what Slick gave back"
          >
            {(active) => <WeekDemo active={active} />}
          </Card>
        </div>
      </div>
    </section>
  );
}
