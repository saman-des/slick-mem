import type { CSSProperties, ReactNode } from "react";

import { useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Check, X } from "lucide-react";

import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { LogoMark } from "../auth/parts.tsx";
import "../auth/auth.css";
import "./brief.css";
import { user } from "./data.ts";
import "./home.css";
import { DECISIONS, TABS, TODAY } from "./HomeBrief.tsx";
import { Glass } from "./icons.tsx";
import { Disc, Press } from "./parts.tsx";

/**
 * Three more takes on the Brief. Same content and the same rules as version A
 * (HomeBrief.tsx): Slick speaks first, one decision per card, minutes back is
 * the score. What changes is where the weight sits.
 *
 *   B · Focus         one large card owns the screen; decide and move on
 *   C · Conversation  Slick talks; everything that needs you is one list
 *   D · Orbit         the score is the hero, as a ring; cards slide sideways
 */

/** The bar every version shares: Brief, Packs, the Slick orb, Memory, Goals. */
function Dock() {
  const [tab, setTab] = useState("brief");
  const button = (t: (typeof TABS)[number]) => (
    <Press key={t.id} aria-current={tab === t.id ? "page" : undefined} className="sm-tab" onPress={() => setTab(t.id)}>
      <Glass name={t.icon} size={30} tone={tab === t.id ? "brand" : "dim"} />
      <span className="sm-tab__label">{t.label}</span>
    </Press>
  );

  return (
    <div className="sm-dock">
      <nav aria-label="Main" className="a-bar">
        {TABS.slice(0, 2).map(button)}
        <Press isIconOnly aria-label="Ask or tell Slick" className="sm-orb">
          <Glass name="assistant" size={34} tone="mono" />
        </Press>
        {TABS.slice(2).map(button)}
      </nav>
    </div>
  );
}

function Frame({ kind, backdrop, children }: { kind: string; backdrop: ReactNode; children: ReactNode }) {
  return (
    <PhoneFrame
      backdrop={
        <>
          {backdrop}
          <div className="sm-grain" />
        </>
      }
      className={`sm home-a brief ${kind}`}
      floating={<Dock />}
    >
      <div className="flex flex-col px-5 pb-40 pt-1">{children}</div>
    </PhoneFrame>
  );
}

const Me = () => (
  <Press aria-label="Profile and apps" className="b-me">
    <Disc initials={user.initials} name={user.first} photo={user.photo} size={40} tone={["#9CCBFF", "#1B50E2"]} />
  </Press>
);

/* ---------- B · Focus ---------- */

export function HomeBriefB() {
  const [made, setMade] = useState(0);
  const card = DECISIONS[made];
  const left = DECISIONS.length - made;

  return (
    <Frame backdrop={<div className="bb-glow" />} kind="brief-b">
      <header className="flex items-center justify-between">
        <Me />
        <p className="bb-date">Saturday, December 5</p>
        <Press isIconOnly aria-label="Notifications" className="sm-icon">
          <Glass name="bell" size={26} tone="mono" />
        </Press>
      </header>

      <div className="bb-score">
        <p>
          <b className="tabular">{52 + made * 2}m</b>
          <span>back today</span>
        </p>
        <ul>
          <li>
            <b className="tabular">{left}</b> need you
          </li>
          <li>
            <b className="tabular">{14 + made}</b> done
          </li>
        </ul>
      </div>

      {card ? (
        <div className="bb-deck" data-behind={Math.min(left - 1, 2)}>
          <article key={card.ask} className="sm-glass b-card bb-card">
            <p className="b-where">
              <span className="b-chip">
                <Glass name={card.icon} size={18} />
              </span>
              <span className="min-w-0 flex-1 truncate">{card.where}</span>
            </p>
            <h2 className="b-ask bb-ask">{card.ask}</h2>
            <p className={card.quote ? "sm-quote b-detail" : "b-detail"}>{card.quote ? `“${card.detail}”` : card.detail}</p>
            {card.rule ? (
              <p className="b-rule bb-rule">
                <Glass name="lock" size={14} tone="dim" />
                {card.rule}
              </p>
            ) : null}
            <div className="bb-actions">
              <Press isIconOnly aria-label={card.no} className="sm-icon bb-no" onPress={() => setMade((n) => n + 1)}>
                <X className="size-5" strokeWidth={2.5} />
              </Press>
              <Press className="sm-btn sm-btn--primary flex-1" onPress={() => setMade((n) => n + 1)}>
                {card.yes}
              </Press>
            </div>
          </article>
        </div>
      ) : (
        <div className="sm-glass b-card bb-card bb-clear" role="status">
          <span aria-hidden="true" className="b-tick">
            <Check className="size-6" strokeWidth={3} />
          </span>
          <h2 className="b-ask bb-ask">All set, {user.first}.</h2>
          <p className="b-detail">Nothing needs you right now. I&apos;ll keep things moving.</p>
          <Press className="sm-btn sm-btn--dark mt-5" onPress={() => setMade(0)}>
            Replay
          </Press>
        </div>
      )}

      <div aria-hidden="true" className="bb-dots">
        {DECISIONS.map((d, i) => (
          <i key={d.ask} data-on={i === made || undefined} data-done={i < made || undefined} />
        ))}
      </div>
    </Frame>
  );
}

/* ---------- C · Conversation ---------- */

const DONE = [
  { title: "Blocked a spam call", note: "+1 415 •• 0192 · scam pattern", undo: false },
  { title: "Logged lunch, 620 cal", note: "Counts toward Run a 10K", undo: true },
  { title: "Added ‘Call Mom’ at 6 PM", note: "You asked on Monday", undo: true },
];

export function HomeBriefC() {
  const [ok, setOk] = useState<string[]>([]);
  const left = DECISIONS.length - ok.length;

  return (
    <Frame backdrop={<div className="bc-glow" />} kind="brief-c">
      <header className="flex items-center justify-between">
        <span className="flex items-center gap-2.5">
          <LogoMark size={38} />
          <span className="bc-name">Slick</span>
        </span>
        <span className="bc-back">
          <b className="tabular">{52 + ok.length * 2}m</b> back today
        </span>
      </header>

      <div className="bc-say">
        <h1>Morning, {user.first}.</h1>
        <p>
          {left > 0 ? (
            <>
              Overnight I got <b>{left} {left === 1 ? "thing" : "things"} ready</b> for you and took care of <b>11</b> you&apos;ve allowed.
            </>
          ) : (
            <>You&apos;re up to date. I&apos;ll keep things moving.</>
          )}
        </p>
      </div>

      <section className="mt-6">
        <h2 className="bc-head">
          Needs your OK <span className="tabular">{left}</span>
        </h2>
        <div className="sm-glass bc-list">
          {DECISIONS.map((d) => {
            const done = ok.includes(d.ask);
            return (
              <div key={d.ask} className="bc-row" data-done={done || undefined}>
                <span className="b-chip">
                  <Glass name={d.icon} size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <b>{d.ask}</b>
                  <span>{d.where}</span>
                </span>
                {done ? (
                  <span aria-label="Done" className="bc-ok" role="img">
                    <Check className="size-3.5" strokeWidth={3.4} />
                  </span>
                ) : (
                  <Press className="sm-btn sm-btn--primary bc-yes" onPress={() => setOk((list) => [...list, d.ask])}>
                    {d.yes.split(" ")[0]}
                  </Press>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="bc-head">
          Done for you <span className="tabular">{14 + ok.length}</span>
        </h2>
        <div className="sm-glass bc-list">
          {DONE.map((d) => (
            <div key={d.title} className="bc-row bc-row--quiet">
              <span aria-hidden="true" className="bc-ok">
                <Check className="size-3.5" strokeWidth={3.4} />
              </span>
              <span className="min-w-0 flex-1">
                <b>{d.title}</b>
                <span>{d.note}</span>
              </span>
              {d.undo ? <Press className="sm-link">Undo</Press> : null}
            </div>
          ))}
        </div>
      </section>
    </Frame>
  );
}

/* ---------- D · Orbit ---------- */

export function HomeBriefD() {
  const [gone, setGone] = useState<string[]>([]);
  const cards = DECISIONS.filter((d) => !gone.includes(d.ask));
  const minutes = 52 + gone.length * 2;
  // The ring fills toward an hour given back.
  const ring = 2 * Math.PI * 86;

  return (
    <Frame backdrop={<div className="bd-sky" />} kind="brief-d">
      <header className="flex items-center justify-between">
        <Me />
        <p className="bb-date">Morning, {user.first}</p>
        <Press isIconOnly aria-label="Notifications" className="sm-icon">
          <Glass name="bell" size={26} tone="mono" />
        </Press>
      </header>

      <div className="bd-hero">
        <svg aria-hidden="true" fill="none" height="208" viewBox="0 0 208 208" width="208">
          <defs>
            <linearGradient id="bd-ring" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#ffffff" />
              <stop offset="1" stopColor="#5a96ff" />
            </linearGradient>
          </defs>
          <circle cx="104" cy="104" r="86" stroke="rgb(255 255 255 / 0.12)" strokeWidth="10" />
          <circle
            className="bd-arc"
            cx="104"
            cy="104"
            r="86"
            stroke="url(#bd-ring)"
            strokeDasharray={ring}
            strokeDashoffset={ring * (1 - Math.min(minutes / 60, 1))}
            strokeLinecap="round"
            strokeWidth="10"
            transform="rotate(-90 104 104)"
          />
        </svg>
        <p className="bd-num">
          <b className="tabular">{minutes}m</b>
          <span>back today</span>
        </p>
      </div>
      <ul className="bd-stats">
        <li>
          <b className="tabular">{cards.length}</b> need you
        </li>
        <li>
          <b className="tabular">{14 + gone.length}</b> done for you
        </li>
      </ul>

      {cards.length ? (
        <div className="bd-rail device-scroll">
          {cards.map((d, i) => (
            <article key={d.ask} className="sm-glass b-card bd-card" style={{ "--i": i } as CSSProperties}>
              <p className="b-where">
                <span className="b-chip">
                  <Glass name={d.icon} size={18} />
                </span>
                <span className="min-w-0 flex-1 truncate">{d.where}</span>
              </p>
              <h2 className="b-ask bd-ask">{d.ask}</h2>
              <div className="b-actions">
                <Press className="sm-btn sm-btn--dark" onPress={() => setGone((g) => [...g, d.ask])}>
                  {d.no}
                </Press>
                <Press className="sm-btn sm-btn--primary b-yes" onPress={() => setGone((g) => [...g, d.ask])}>
                  {d.yes}
                </Press>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="sm-glass b-card b-clear mt-5" role="status">
          <span aria-hidden="true" className="b-tick">
            <Check className="size-6" strokeWidth={3} />
          </span>
          <div>
            <h2 className="b-ask">You&apos;re up to date</h2>
            <p className="b-detail">That took about a minute.</p>
          </div>
          <Press className="sm-link" onPress={() => setGone([])}>
            Replay
          </Press>
        </div>
      )}

      <div className="bd-today">
        {TODAY.map((e) => (
          <span key={e.title} className="sm-glass">
            <b className="tabular">{e.time}</b>
            {e.title}
          </span>
        ))}
      </div>
    </Frame>
  );
}
