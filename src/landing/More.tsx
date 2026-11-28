import type { CSSProperties } from "react";

import { Check, X } from "lucide-react";

import { LogoMark } from "../screens/auth/parts.tsx";
import { Glass, type GlassName } from "../screens/home/icons.tsx";
import { APPS, Logo } from "./brands.tsx";
import { Reveal, Words } from "./fx.tsx";

/* ---- Before and after ---- */

const BEFORE = [
  "Promises scattered across your chats",
  "Birthdays you remember the day after",
  "Replies you meant to send last week",
];

const AFTER = [
  "Every promise in one list, with its source",
  "Dates surface early, with an idea attached",
  "Replies drafted and waiting for your yes",
];

/** Product facts, not statistics: each one is a rule the app follows. */
const FACTS = [
  { n: "1", label: "memory across every app you connect" },
  { n: "2", label: "spaces, Personal and Work, never mixed" },
  { n: "0", label: "messages sent without your approval" },
];

export function Compare() {
  return (
    <section className="lp-section">
      <div className="lp-wrap lp-narrow">
        <header className="lp-head">
          <Words className="lp-h2" text={"Stop keeping it all\nin your head"} />
          <Reveal delay={0.15}>
            <p className="lp-lede">The same life and the same apps. One of them finally remembers for you.</p>
          </Reveal>
        </header>
        <Reveal className="lp-compare">
          <div className="lp-compare__side">
            <h3>Without SlickMemory</h3>
            <ul>
              {BEFORE.map((line) => (
                <li key={line}>
                  <i>
                    <X className="size-3" strokeWidth={3} />
                  </i>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="lp-compare__side lp-compare__side--after">
            <h3>With SlickMemory</h3>
            <ul>
              {AFTER.map((line) => (
                <li key={line}>
                  <i>
                    <Check className="size-3" strokeWidth={3.4} />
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
              <b>{fact.n}</b>
              <span>{fact.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Apps: everything flows into one hub ---- */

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
            <p className="lp-lede">Connect an app in a few taps. SlickMemory starts reading, and your people begin to appear.</p>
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

/* ---- Trust: three promises the product makes ---- */

const PROMISES: { icon: GlassName; title: string; text: string }[] = [
  {
    icon: "approvals",
    title: "Nothing happens without a yes",
    text: "You see the exact message, amount or order before it goes anywhere.",
  },
  {
    icon: "eye",
    title: "Every fact shows its source",
    text: "Tap any detail to see the chat, email or event it came from.",
  },
  {
    icon: "people",
    title: "Personal stays personal",
    text: "Your Personal space is never visible to your team at work.",
  },
];

export function Promises() {
  return (
    <section className="lp-section">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Your memory\nstays yours"} />
          <Reveal delay={0.15}>
            <p className="lp-lede">An assistant that knows this much has to earn it. These are the rules it works by.</p>
          </Reveal>
        </header>
        <div className="lp-promises">
          {PROMISES.map((p, i) => (
            <Reveal key={p.title} className="lp-card lp-promise" delay={i * 0.1}>
              <span className="lp-promise__icon">
                <Glass name={p.icon} size={30} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
