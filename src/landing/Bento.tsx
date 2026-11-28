import type { ReactNode } from "react";

import { useRef } from "react";

import { Check } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { siGmail, siGooglecalendar, siWhatsapp } from "simple-icons";

import { type TagKind, draft, others, people } from "../screens/home/data.ts";
import { Glass, type GlassName } from "../screens/home/icons.tsx";
import { Disc, Tag } from "../screens/home/parts.tsx";
import { Logo } from "./brands.tsx";
import { EASE, Reveal, Words, usePhase, useTyped } from "./fx.tsx";

/**
 * "Features": four cards, each with a small piece of the app playing on a loop.
 * The loops only run while the card is on screen. They are pictures of the
 * app, not controls, so they are hidden from screen readers and the text
 * under each one says what it shows.
 */

/* ---- 1. The people who need you, rising to the top one by one ---- */

interface Row {
  id: string;
  name: string;
  why: string;
  tag: TagKind;
  tone: [string, string];
  initials: string;
  photo?: string;
  icon?: GlassName;
}

const ROWS: Row[] = [
  ...people.map((p) => ({
    id: p.id,
    name: p.name,
    why: p.reason,
    tag: p.tag,
    tone: p.tone,
    initials: p.initials,
    photo: p.photo,
    icon: p.photo ? undefined : ("team" as GlassName),
  })),
  { ...others[0], why: "Asked about dinner on Friday", tag: "reply" as TagKind },
];

const ROW_TIMES = ROWS.map(() => 2600);

function PeopleDemo({ active }: { active: boolean }) {
  const step = usePhase(ROW_TIMES, active);
  const rows = [0, 1, 2].map((k) => ROWS[(step + k) % ROWS.length]);

  return (
    <div className="lp-stack">
      <AnimatePresence initial={false} mode="popLayout">
        {rows.map((p, k) => (
          <motion.div
            key={p.id}
            layout
            animate={{ opacity: 1 - k * 0.3, y: 0, scale: 1 - k * 0.035 }}
            className="lp-row"
            data-top={k === 0 || undefined}
            exit={{ opacity: 0, y: -26, scale: 0.94 }}
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Disc icon={p.icon} initials={p.initials} name={p.name} photo={p.photo} size={40} tone={p.tone} />
            <span className="lp-row__text">
              <b>{p.name}</b>
              <span>{p.why}</span>
            </span>
            <Tag kind={p.tag} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ---- 2. A draft is written, waits, and is sent only after a yes ---- */

const DRAFT_TIMES = [3300, 1300, 450, 2600] as const;
const DRAFT_TEXT = "Hi, I'd like to renew the lease for another 12 months at the current rate.";

function DraftDemo({ active }: { active: boolean }) {
  const phase = usePhase(DRAFT_TIMES, active);
  const typed = useTyped(DRAFT_TEXT, active && phase === 0, 36);
  const text = phase === 0 ? typed : DRAFT_TEXT;
  const sent = phase === 3;

  return (
    <div className="lp-draft" data-sent={sent || undefined}>
      <div className="lp-draft__head">
        <Disc icon="team" initials="P" size={34} tone={["#8FB4FF", "#2B3FD6"]} />
        <span>
          <b>To {draft.to}</b>
          <small>
            <Logo color="brand" icon={siGmail} size={11} /> Gmail
          </small>
        </span>
      </div>
      <p className="lp-draft__body">
        {text}
        {phase === 0 ? <i className="lp-caret" /> : null}
      </p>
      <div className="lp-draft__foot">
        <AnimatePresence initial={false} mode="wait">
          {sent ? (
            <motion.span
              key="sent"
              animate={{ opacity: 1, y: 0 }}
              className="lp-sent"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <i>
                <Check className="size-3.5" strokeWidth={3.2} />
              </i>
              Sent, because you approved it
            </motion.span>
          ) : (
            <motion.span
              key="ask"
              animate={{ opacity: 1 }}
              className="lp-draft__btns"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <span className="lp-mini lp-mini--primary" data-ready={phase === 1 || undefined} data-tap={phase === 2 || undefined}>
                Approve
              </span>
              <span className="lp-mini">Edit</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---- 3. A question in plain words, an answer with its sources ---- */

const ASKS = [
  {
    q: "What did Maya say about her birthday?",
    a: "Her birthday is in 9 days. She mentioned wanting a cookbook.",
    from: [
      { name: "Calendar", icon: siGooglecalendar },
      { name: "WhatsApp", icon: siWhatsapp },
    ],
  },
  {
    q: "When is the lease renewal due?",
    a: "December 1. Parkview Apts emailed the terms last week.",
    from: [{ name: "Gmail", icon: siGmail }],
  },
];

const ASK_TIMES = [2700, 900, 3800, 2700, 900, 3800] as const;

function AskDemo({ active }: { active: boolean }) {
  const phase = usePhase(ASK_TIMES, active);
  const ask = ASKS[phase < 3 ? 0 : 1];
  const part = phase % 3;
  const typed = useTyped(ask.q, active && part === 0, 42);

  return (
    <div className="lp-ask">
      <div className="lp-askbar">
        <Glass name="assistant" size={20} />
        <span className="lp-askbar__text">
          {part === 0 ? typed : ask.q}
          {part === 0 ? <i className="lp-caret" /> : null}
        </span>
        <i className="lp-askbar__mic">
          <Glass name="mic" size={18} tone="mono" />
        </i>
      </div>
      <div className="lp-answer-slot">
        <AnimatePresence mode="wait">
          {part === 1 ? (
            <motion.div
              key="think"
              animate={{ opacity: 1 }}
              className="lp-think"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <i />
              <i />
              <i />
            </motion.div>
          ) : null}
          {part === 2 ? (
            <motion.div
              key={ask.q}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              className="lp-answer"
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <p>{ask.a}</p>
              <div className="lp-answer__from">
                <small>From</small>
                {ask.from.map((s) => (
                  <span key={s.name} className="lp-src">
                    <Logo color="brand" icon={s.icon} size={12} />
                    {s.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---- 4. Personal and Work, switching without ever mixing ---- */

const SPACE_TIMES = [3200, 3200] as const;

const SPACES = [
  [
    { name: "Maya", why: "Birthday in 9 days", photo: people[1].photo, tone: people[1].tone, initials: "M" },
    { name: "Jordan", why: "Trip photos promised", photo: people[0].photo, tone: people[0].tone, initials: "J" },
  ],
  [
    { name: "Parkview Apts", why: "Lease renewal due Dec 1", photo: undefined, tone: people[2].tone, initials: "P" },
    { name: "Acme Supplies", why: "Order to confirm by Friday", photo: undefined, tone: ["#7DD3FC", "#1D4ED8"] as [string, string], initials: "A" },
  ],
];

function SpaceDemo({ active }: { active: boolean }) {
  const work = usePhase(SPACE_TIMES, active) === 1;

  return (
    <div className="lp-space">
      <div className="sm-switch" data-value={work ? "work" : "personal"}>
        <span className="sm-switch__thumb" />
        <span className="lp-space__opt" data-on={!work || undefined}>
          Personal
        </span>
        <span className="lp-space__opt" data-on={work || undefined}>
          Work
        </span>
      </div>
      <div className="lp-space__list">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={work ? "work" : "personal"}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: work ? 24 : -24, filter: "blur(6px)" }}
            initial={{ opacity: 0, x: work ? 24 : -24, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {SPACES[work ? 1 : 0].map((p) => (
              <div key={p.name} className="lp-row" data-top>
                <Disc icon={p.photo ? undefined : "team"} initials={p.initials} name={p.name} photo={p.photo} size={36} tone={p.tone} />
                <span className="lp-row__text">
                  <b>{p.name}</b>
                  <span>{p.why}</span>
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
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
          <Words className="lp-h2" text={"Everything about everyone,\nready when you need it"} />
          <Reveal delay={0.15}>
            <p className="lp-lede">Ask in plain words. Get the answer, where it came from, and the next step.</p>
          </Reveal>
        </header>
        <div className="lp-bento">
          <Card
            delay={0}
            span={5}
            text="The people waiting on you come first, each with the reason and one clear next step."
            title="Start with who needs you"
          >
            {(active) => <PeopleDemo active={active} />}
          </Card>
          <Card
            delay={0.1}
            span={7}
            text="Replies, reminders and orders are written for you, then wait. You read the exact words and decide."
            title="Drafts that wait for your yes"
          >
            {(active) => <DraftDemo active={active} />}
          </Card>
          <Card
            delay={0}
            span={7}
            text="Type or say it the way you would to a friend. Every answer shows the chat, email or event it came from."
            title="Ask anything about anyone"
          >
            {(active) => <AskDemo active={active} />}
          </Card>
          <Card
            delay={0.1}
            span={5}
            text="Two spaces, one switch. What is in Personal is never visible to your team."
            title="Personal and Work stay apart"
          >
            {(active) => <SpaceDemo active={active} />}
          </Card>
        </div>
      </div>
    </section>
  );
}
