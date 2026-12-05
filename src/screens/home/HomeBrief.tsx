import { Fragment, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Check, ChevronRight } from "lucide-react";

import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "./brief.css";
import { user } from "./data.ts";
import "./home.css";
import { Glass, type GlassName } from "./icons.tsx";
import { Disc, Press, SectionHead } from "./parts.tsx";

/**
 * Home · the Brief (the manager's "Slick works, you decide" direction).
 *
 * Slick speaks first: the screen opens on what it already got ready, not on
 * an empty box. Each thing that needs you is one card with one decision.
 * Decide, and the next card comes up. The three numbers keep score, led by
 * the minutes Slick has given back today.
 *
 * It uses the Horizon look from Home A. Sample content only.
 */

export interface Decision {
  icon: GlassName;
  where: string;
  ask: string;
  detail: string;
  quote?: boolean;
  /** A line under the buttons, for rules the user should always see. */
  rule?: string;
  no: string;
  mid?: string;
  yes: string;
}

export const DECISIONS: Decision[] = [
  {
    icon: "mail",
    where: "Reply draft · JT, work email",
    ask: "Send JT the Q4 deck?",
    detail: "Hey JT, deck attached. Happy to walk through it Friday.",
    quote: true,
    no: "Skip",
    mid: "Edit",
    yes: "Send",
  },
  {
    icon: "money",
    where: "Finances · due Friday",
    ask: "Pay rent, $1,200?",
    detail: "Same as last month, to Parkside Properties from Chase ••4471.",
    rule: "Money always needs Face ID.",
    no: "Not yet",
    yes: "Review and pay",
  },
  {
    icon: "goals",
    where: "Run a 10K · week 4",
    ask: "Move your run to Sunday 9 AM?",
    detail: "Rain on Saturday. You're free Sunday, and it keeps you at 3 runs this week.",
    no: "Skip",
    yes: "Move it",
  },
];

export const TODAY = [
  { time: "6:00", title: "Call Mom", note: "You asked on Monday" },
  { time: "7:30", title: "Dinner with JT", note: "Friday · Kin Khao" },
];

export const TABS: { id: string; label: string; icon: GlassName }[] = [
  { id: "brief", label: "Brief", icon: "home" },
  { id: "packs", label: "Packs", icon: "packs" },
  { id: "memory", label: "Memory", icon: "memory" },
  { id: "goals", label: "Goals", icon: "goals" },
];

/**
 * Three takes on the bottom bar, all with the same layout: two tabs, Slick in
 * the middle, two tabs.
 *   a  Lit pill     the open tab sits on a lighter pill, label under the icon
 *   b  Label pill   only the open tab shows its name, beside the icon
 *   c  Raised orb   no pill; a small light marks the open tab and Slick lifts out
 */
export type BriefNav = "a" | "b" | "c";

export function HomeBrief({ nav = "a" }: { nav?: BriefNav }) {
  const [tab, setTab] = useState("brief");
  /** How many decisions have been made, and how many of those were a yes. */
  const [made, setMade] = useState(0);
  const [yeses, setYeses] = useState(0);

  const left = DECISIONS.length - made;
  const card = DECISIONS[made];
  const decide = (yes: boolean) => {
    setMade((n) => n + 1);
    if (yes) setYeses((n) => n + 1);
  };

  const tabButton = (t: (typeof TABS)[number]) => (
    <Press
      key={t.id}
      aria-current={tab === t.id ? "page" : undefined}
      aria-label={t.label}
      className="n-tab"
      onPress={() => setTab(t.id)}
    >
      <Glass name={t.icon} size={24} tone={tab !== t.id ? "dim" : nav === "c" ? "brand" : "mono"} />
      <span className="n-tab__label">{t.label}</span>
    </Press>
  );

  return (
    <PhoneFrame
      backdrop={
        <>
          <div className="a-sky" />
          <div className="a-field" />
          <div className="sm-grain" />
        </>
      }
      className="sm home-a brief"
      floating={
        <div className="sm-dock">
          <nav aria-label="Main" className="n-bar" data-nav={nav}>
            <div className="n-side">{TABS.slice(0, 2).map(tabButton)}</div>
            <Press isIconOnly aria-label="Ask or tell Slick" className="sm-orb n-orb">
              <Glass name="assistant" size={28} tone="mono" />
            </Press>
            <div className="n-side">{TABS.slice(2).map(tabButton)}</div>
          </nav>
        </div>
      }
    >
      <div className="flex flex-col px-5 pb-40 pt-1">
        <header className="flex items-center justify-between">
          <Press aria-label="Profile and apps" className="b-me">
            <Disc initials={user.initials} name={user.first} photo={user.photo} size={40} tone={["#9CCBFF", "#1B50E2"]} />
          </Press>
          <Press isIconOnly aria-label="Notifications" className="sm-icon">
            <Glass name="bell" size={26} tone="mono" />
          </Press>
        </header>

        <section className="mt-7">
          <h1 className="a-hello">{left > 0 ? `Morning, ${user.first}.` : `All set, ${user.first}.`}</h1>
          <p className="a-sum">
            {left === DECISIONS.length ? (
              <>
                Overnight I got <b>3 things ready</b> for you and took care of <b>11</b> you&apos;ve allowed.
              </>
            ) : left > 0 ? (
              <>
                <b>
                  {left} {left === 1 ? "thing" : "things"} left.
                </b>{" "}
                About a minute.
              </>
            ) : (
              <>Nothing needs you right now. I&apos;ll keep things moving.</>
            )}
          </p>
        </section>

        {/* The score: time given back leads, then what is waiting and what is done. */}
        <div className="b-score mt-6">
          <div className="b-stat b-stat--lead">
            <b className="tabular">{52 + made * 2}m</b>
            <span>back today</span>
          </div>
          <div className="b-stat">
            <b className="tabular">{left}</b>
            <span>need you</span>
          </div>
          <div className="b-stat">
            <b className="tabular">{14 + yeses}</b>
            <span>done</span>
          </div>
        </div>

        {/* One decision at a time. The edges behind it show how many are still waiting. */}
        <section className="mt-6">
          {card ? (
            <div className="b-stack" data-behind={Math.min(left - 1, 2)}>
              <article key={card.ask} className="sm-glass b-card">
                <p className="b-where">
                  <span className="b-chip">
                    <Glass name={card.icon} size={18} />
                  </span>
                  <span className="min-w-0 flex-1 truncate">{card.where}</span>
                  <span className="tabular">
                    {made + 1} of {DECISIONS.length}
                  </span>
                </p>
                <h2 className="b-ask">{card.ask}</h2>
                <p className={card.quote ? "sm-quote b-detail" : "b-detail"}>{card.quote ? `“${card.detail}”` : card.detail}</p>
                <div className="b-actions">
                  <Press className="sm-btn sm-btn--dark" onPress={() => decide(false)}>
                    {card.no}
                  </Press>
                  {card.mid ? <Press className="sm-btn sm-btn--dark">{card.mid}</Press> : null}
                  <Press className="sm-btn sm-btn--primary b-yes" onPress={() => decide(true)}>
                    {card.yes}
                  </Press>
                </div>
                {card.rule ? (
                  <p className="b-rule">
                    <Glass name="lock" size={14} tone="dim" />
                    {card.rule}
                  </p>
                ) : null}
              </article>
            </div>
          ) : (
            <div className="sm-glass b-card b-clear" role="status">
              <span aria-hidden="true" className="b-tick">
                <Check className="size-6" strokeWidth={3} />
              </span>
              <div>
                <h2 className="b-ask">You&apos;re up to date</h2>
                <p className="b-detail">That took about a minute.</p>
              </div>
              <Press
                className="sm-link"
                onPress={() => {
                  setMade(0);
                  setYeses(0);
                }}
              >
                Replay
              </Press>
            </div>
          )}
        </section>

        <Press className="sm-glass b-done mt-3">
          <span className="b-chip">
            <Glass name="approvals" size={18} />
          </span>
          <span className="min-w-0 flex-1 text-left">
            <b>Done for you</b>
            <span>{14 + yeses} things, only ones you allowed</span>
          </span>
          <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-white/40" />
        </Press>

        <section className="mt-8">
          <SectionHead title="Today" />
          <div className="sm-glass px-4 py-1.5">
            {TODAY.map((e, i) => (
              <Fragment key={e.title}>
                {i > 0 ? <div className="sm-rule" /> : null}
                <div className="flex items-center gap-3 py-3">
                  <span className="a-time">{e.time}</span>
                  <span className="h-8 w-px bg-white/10" />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium tracking-tight">{e.title}</span>
                    <span className="block text-[13px] text-[color:var(--ink-2)]">{e.note}</span>
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </section>
      </div>
    </PhoneFrame>
  );
}
