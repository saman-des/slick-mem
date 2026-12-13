import type { ReactNode } from "react";

import { Fragment, useState } from "react";

import { TextArea } from "@heroui/react";
import "@fontsource-variable/manrope/index.css";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { BackButton } from "../auth/parts.tsx";
import { AppLogo } from "../setup/logos.tsx";
import "./brief.css";
import { user } from "./data.ts";
import { Dock } from "./Dock.tsx";
import { Origin } from "./Home.tsx";
import "./home.css";
import { Glass } from "./icons.tsx";
import { Press } from "./parts.tsx";
import { DECISIONS, DRAFT, WEEK, backHome, progress, settle } from "./today.ts";

/**
 * The screens that open from Home:
 *
 *   HomeWhy   "Why this?" for one decision: why now, what Slick checked, why it asks
 *   HomeEdit  change a drafted reply, by hand or by asking Slick to rewrite it
 *   HomePay   the Face ID sheet every payment goes through
 *   HomeWeek  the weekly report
 */

const BACKDROP = (
  <>
    <div className="d-sky" />
    <div className="sm-grain" />
  </>
);

/** A screen one step in from Home: a back button, a title, and the bottom bar unless it is a focused task. */
function Sub({ title, sub, children, footer }: { title: string; sub?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  const nav = useBoardNav();
  return (
    <PhoneFrame backdrop={BACKDROP} className="sm home-a brief" floating={footer ? undefined : <Dock active="home" />}>
      <div className={footer ? "flex min-h-0 flex-1 flex-col px-5 pt-1" : "flex flex-col px-5 pb-40 pt-1"}>
        <header className="flex items-center">
          <BackButton onPress={() => backHome(nav)} />
        </header>
        <h1 className="d-title">{title}</h1>
        {sub ? <p className="d-sub">{sub}</p> : null}
        {children}
        {footer ? <div className="d-foot">{footer}</div> : null}
      </div>
    </PhoneFrame>
  );
}

/* ---- Why this? ---- */

export function HomeWhy() {
  const nav = useBoardNav();
  const card = DECISIONS[nav.live ? Math.min(progress.made, DECISIONS.length - 1) : 0];

  const done = (yes: boolean) => {
    settle(yes);
    backHome(nav);
  };

  return (
    <Sub
      sub={
        <>
          <Origin card={card} />
          {card.where}
        </>
      }
      title={card.ask}
    >
      <section className="sm-glass b-card d-draft">
        <p className={card.quote ? "sm-quote b-detail" : "b-detail"}>{card.quote ? `“${card.detail}”` : card.detail}</p>
        <div className="b-actions">
          <Press className="sm-btn sm-btn--dark" onPress={() => done(false)}>
            {card.no}
          </Press>
          {card.mid ? (
            <Press className="sm-btn sm-btn--dark" onPress={card.id === "reply" ? () => nav.go("home-edit") : undefined}>
              {card.mid}
            </Press>
          ) : null}
          <Press className="sm-btn sm-btn--primary b-yes" onPress={() => (card.id === "pay" ? nav.go("home-pay") : done(true))}>
            {card.yes}
          </Press>
        </div>
      </section>

      <section className="d-sec">
        <h2>Why now</h2>
        <p className="sm-glass d-text">{card.why}</p>
      </section>

      <section className="d-sec">
        <h2>What I checked</h2>
        <div className="sm-glass px-4 py-1">
          {card.checked.map((src, i) => (
            <Fragment key={src.text}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="d-src">
                <span className="b-chip">
                  <AppLogo name={src.logo} size={18} />
                </span>
                <span className="min-w-0">
                  <b>{src.text}</b>
                  <span>{src.from}</span>
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Why I&apos;m asking first</h2>
        <div className="sm-glass d-text d-limit">
          <Glass name="lock" size={18} tone="dim" />
          <span className="min-w-0 flex-1">{card.limit}</span>
          <Press className="sm-link" onPress={nav.has("profile") ? () => nav.go("profile") : undefined}>
            Change
          </Press>
        </div>
      </section>
    </Sub>
  );
}

/* ---- Edit reply ---- */

const REWRITES: { label: string; text: string }[] = [
  { label: "Shorter", text: "Hi Raj, lease attached. Can you fix the fan next week?" },
  {
    label: "More formal",
    text: "Hello Raj, please find the signed lease attached. Could you arrange for the bathroom fan to be repaired next week?",
  },
  {
    label: "Friendlier",
    text: "Hi Raj! The signed lease is attached, thanks for waiting. Any chance you could fix the bathroom fan next week?",
  },
  { label: "Add a time", text: `${DRAFT} I'm home Tuesday after 4.` },
  { label: "Translate", text: "Hola Raj, adjunto el contrato firmado. ¿Puedes arreglar el ventilador del baño la próxima semana?" },
];

export function HomeEdit() {
  const nav = useBoardNav();
  const [text, setText] = useState(DRAFT);
  const [style, setStyle] = useState<string | null>(null);

  const rewrite = (r: (typeof REWRITES)[number]) => {
    const off = style === r.label;
    setStyle(off ? null : r.label);
    setText(off ? DRAFT : r.text);
  };
  const send = () => {
    settle(true);
    backHome(nav);
  };

  return (
    <Sub
      footer={
        <>
          <Press className="sm-btn sm-btn--dark" onPress={() => backHome(nav)}>
            Save draft
          </Press>
          <Press className="sm-btn sm-btn--primary flex-1" isDisabled={text.trim() === ""} onPress={send}>
            Send
          </Press>
        </>
      }
      sub={
        <>
          <span className="b-chip">
            <AppLogo name="whatsapp" size={18} />
          </span>
          To Raj on WhatsApp
        </>
      }
      title="Edit reply"
    >
      <TextArea
        aria-label="Your reply"
        className="d-edit"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setStyle(null);
        }}
      />

      <section className="d-sec">
        <h2>Ask Slick to rewrite it</h2>
        <div className="d-chips">
          {REWRITES.map((r) => (
            <Press key={r.label} aria-pressed={style === r.label} className="d-chip" onPress={() => rewrite(r)}>
              {r.label}
            </Press>
          ))}
        </div>
      </section>
    </Sub>
  );
}

/* ---- Pay, with Face ID ---- */

export function HomePay() {
  const nav = useBoardNav();
  const pay = () => {
    settle(true);
    backHome(nav);
  };

  return (
    <PhoneFrame
      backdrop={BACKDROP}
      className="sm home-a brief"
      floating={
        <>
          <div aria-hidden="true" className="p-scrim" />
          <section aria-label="Pay Con Edison" className="p-sheet">
            <span aria-hidden="true" className="p-handle" />
            <p className="p-to">
              <span className="b-chip">
                <Glass name="money" size={18} />
              </span>
              Pay Con Edison
            </p>
            <p className="p-amount tabular">$86.40</p>

            <dl className="p-rows">
              <div>
                <dt>From</dt>
                <dd>
                  <AppLogo name="chase" size={16} />
                  Chase checking ••4821
                </dd>
              </div>
              <div>
                <dt>Due</dt>
                <dd>Monday, Dec 14</dd>
              </div>
              <div>
                <dt>Last month</dt>
                <dd>$92.40</dd>
              </div>
            </dl>

            <Press className="sm-btn sm-btn--primary p-pay" onPress={pay}>
              <FaceIdGlyph />
              Confirm with Face ID
            </Press>
            <Press className="sm-link p-cancel" onPress={() => backHome(nav)}>
              Cancel
            </Press>
          </section>
        </>
      }
    >
      {/* Home stays behind the sheet, dimmed, so it is clear where Cancel goes back to. */}
      <div aria-hidden="true" className="flex flex-col px-5 pt-1 opacity-40">
        <div className="h-11" />
        <section className="mt-7">
          <h1 className="a-hello">Morning, {user.first}.</h1>
          <p className="a-sum">
            <b>1 thing left.</b> About a minute.
          </p>
        </section>
      </div>
    </PhoneFrame>
  );
}

function FaceIdGlyph() {
  return (
    <svg aria-hidden="true" fill="none" height="22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 48 48" width="22">
      <path d="M6 16v-4a6 6 0 0 1 6-6h4M32 6h4a6 6 0 0 1 6 6v4M42 32v4a6 6 0 0 1-6 6h-4M16 42h-4a6 6 0 0 1-6-6v-4" />
      <path d="M17 19v3.5M31 19v3.5M24 19v7.5h-2.2M17.5 31.5a9.5 9.5 0 0 0 13 0" />
    </svg>
  );
}

/* ---- Your week ---- */

export function HomeWeek() {
  const nav = useBoardNav();

  return (
    <Sub sub={WEEK.range} title="Your week">
      <div className="w-grid">
        {WEEK.stats.map((s) => (
          <div key={s.label} className={s.lead ? "b-stat b-stat--lead" : "b-stat"}>
            <b className="tabular">{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <section className="d-sec">
        <h2>Highlights</h2>
        <div className="sm-glass px-4 py-1">
          {WEEK.highlights.map((h, i) => (
            <Fragment key={h.title}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="d-src">
                <span className="min-w-0">
                  <b>{h.title}</b>
                  <span>{h.note}</span>
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Still waiting on you</h2>
        <div className="sm-glass d-text d-limit">
          <span className="min-w-0 flex-1">One check-in: the Austin job, 3 months on.</span>
          <Press className="sm-link" onPress={() => backHome(nav)}>
            Answer
          </Press>
        </div>
      </section>

      <Press className="sm-btn sm-btn--dark mt-5 w-full">Share my week</Press>
    </Sub>
  );
}
