import { Fragment, useState } from "react";

import { Input, TextField } from "@heroui/react";

import "@fontsource-variable/manrope/index.css";
import { ArrowLeftRight, Check, ChevronRight, X } from "lucide-react";

import { useBoardNav } from "../../board/nav.tsx";
import "../home/brief.css";
import "../home/home.css";
import { Glass, type GlassName } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { AppLogo } from "../setup/logos.tsx";
import { ASK, CLOSE, KINDS, LEARNED, NEEDS_YOU, PEOPLE, RAJ, RENT, SUGGESTIONS, review } from "./data.ts";
import "./memory.css";
import { Face, Mark, Marked, MemPage, OweTag } from "./parts.tsx";

/**
 * The screens that open from Memory:
 *
 *   MemoryAsk      a question answered from memory, with the proof
 *   MemoryPeople   everyone Slick knows, who needs something first
 *   MemoryPerson   one person: what is owed both ways, what Slick knows
 *   MemoryFact     one fact: how it changed, where it came from, fix or forget
 *   MemoryLearned  this week's new facts, checked one card at a time
 *
 * One rule runs through all of them: nothing is shown without where it came from.
 */

/* ---- Ask your past ---- */

export function MemoryAsk() {
  const nav = useBoardNav();
  const [reminded, setReminded] = useState(false);

  return (
    <MemPage
      back="memory"
      right={
        <span className="m-q">
          <span className="min-w-0 flex-1 truncate">{ASK.question}</span>
          <Press isIconOnly aria-label="Clear" className="m-q__x" onPress={() => nav.go("memory")}>
            <X className="size-3.5" strokeWidth={2.75} />
          </Press>
        </span>
      }
    >
      <section className="m-answer">
        <h1>{ASK.answer}</h1>
        <p>
          {ASK.note[0]}
          <b>{ASK.note[1]}</b>
          {ASK.note[2]}
        </p>
      </section>

      {/* The same answer as a line of time: how long is left before the date that matters. */}
      <section aria-label="Timeline" className="sm-glass m-track">
        <div className="m-track__gaps">
          <span data-soon="">{ASK.gap[0]}</span>
          <span>{ASK.gap[1]}</span>
        </div>
        <div aria-hidden="true" className="m-track__line">
          <i />
          <i />
          <i />
        </div>
        <ol>
          {ASK.track.map((t) => (
            <li key={t.label}>
              <span>{t.label}</span>
              <b>{t.date}</b>
            </li>
          ))}
        </ol>
      </section>

      {/* The proof: the lines of the document the answer was read from. */}
      <section className="sm-glass m-proof">
        <header>
          <Mark origin={{ logo: "googleDrive", from: "" }} size={30} />
          <b>{ASK.doc}</b>
          <span>Found in 2 places</span>
        </header>
        {ASK.proof.map((p) => (
          <div key={p.page} className="m-proof__part">
            <span className="m-proof__page">{p.page}</span>
            <i aria-hidden="true" style={{ width: "72%" }} />
            <p>
              <Marked text={p.text} />
            </p>
            <i aria-hidden="true" style={{ width: "46%" }} />
          </div>
        ))}
      </section>

      <div className="m-actions">
        {reminded ? (
          <div className="m-set" role="status">
            <Check className="size-4" strokeWidth={3} />
            Reminder set for Dec 22
          </div>
        ) : (
          <Press className="sm-btn sm-btn--primary" onPress={() => setReminded(true)}>
            {ASK.remind}
          </Press>
        )}
        <Press className="sm-btn sm-btn--dark">Open lease</Press>
      </div>

      <section className="d-sec">
        <h2>Ask next</h2>
        <div className="m-chips">
          {SUGGESTIONS.slice(1).map((q) => (
            <Press key={q} className="m-sugg">
              {q}
            </Press>
          ))}
        </div>
      </section>

      <p className="m-fine">If nothing in your memory answers it, Slick says “I don&apos;t know”.</p>
    </MemPage>
  );
}

/* ---- People ---- */

export function MemoryPeople() {
  const nav = useBoardNav();
  const total = KINDS[0].count;
  const [query, setQuery] = useState("");
  const found = Object.values(PEOPLE).filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <MemPage back="memory">
      <h1 className="d-title">People</h1>

      <TextField aria-label="Search people" className="m-search" value={query} onChange={setQuery}>
        <Glass name="search" size={22} />
        <Input className="m-search__input" placeholder={`Search ${total} people`} />
        {query.trim() ? <span className="m-search__count tabular">{found.length} found</span> : null}
      </TextField>

      {query.trim() ? (
        <section className="d-sec">
          <div className="sm-glass m-list">
            {found.length ? (
              found.map((p, i) => (
                <Fragment key={p.id}>
                  {i > 0 ? <div className="sm-rule" /> : null}
                  <Press
                    className="m-row m-row--press"
                    onPress={p.id === "raj" ? () => nav.go("memory-person") : undefined}
                  >
                    <Face person={p} size={42} tone={p.owe === "you-owe" ? "amber" : "blue"} />
                    <span className="min-w-0 flex-1">
                      <b>{p.name}</b>
                      <span>{p.line}</span>
                    </span>
                    {p.owe ? <OweTag kind={p.owe} /> : null}
                  </Press>
                </Fragment>
              ))
            ) : (
              <p className="m-none">No one called “{query.trim()}” in your memory.</p>
            )}
          </div>
        </section>
      ) : (
        <>
          <section className="d-sec">
            <h2>Waiting on you</h2>
            <div className="m-needs">
              {NEEDS_YOU.map((p) => (
                <Press
                  key={p.id}
                  className="m-need"
                  onPress={p.id === "raj" ? () => nav.go("memory-person") : undefined}
                >
                  <span className="m-need__top">
                    <Face person={p} size={52} tone="amber" />
                    {p.owe ? <OweTag kind={p.owe} /> : null}
                  </span>
                  <b>{p.name}</b>
                  <span className="m-need__line">{p.line}</span>
                </Press>
              ))}
            </div>
          </section>

          <section className="d-sec">
            <h2>Close to you</h2>
            <div className="sm-glass m-list">
              {CLOSE.map((p, i) => (
                <Fragment key={p.id}>
                  {i > 0 ? <div className="sm-rule" /> : null}
                  <div className="m-row">
                    <Face person={p} size={42} />
                    <span className="min-w-0 flex-1">
                      <b>{p.name}</b>
                      <span>{p.line}</span>
                    </span>
                    {p.owe ? <OweTag kind={p.owe} /> : null}
                  </div>
                </Fragment>
              ))}
            </div>
            <p className="m-fine">The ring round a photo is how recently you talked.</p>
          </section>

          <Press className="m-all">
            All {total} people
            <ChevronRight aria-hidden="true" className="size-4" />
          </Press>
        </>
      )}
    </MemPage>
  );
}

/* ---- One person ---- */

export function MemoryPerson() {
  const nav = useBoardNav();
  const raj = PEOPLE.raj;

  return (
    <MemPage back="memory-people">
      <section className="m-who">
        <div className="m-who__main">
          <Face person={raj} size={66} />
          <div className="min-w-0">
            <h1>{raj.name}</h1>
            <p>{RAJ.role}</p>
          </div>
        </div>
        <div className="m-who__apps">
          <span className="m-share__logos">
            {RAJ.apps.map((app) => (
              <span key={app} className="b-chip">
                <AppLogo name={app} size={15} />
              </span>
            ))}
          </span>
          {RAJ.appsLine}
        </div>
      </section>

      {/* What stands between you, both ways. */}
      <section aria-label="Between you" className="sm-glass m-between">
        <div data-side="you">
          <span>You owe</span>
          <b>{RAJ.youOwe.what}</b>
          <em>{RAJ.youOwe.when}</em>
        </div>
        <i aria-hidden="true">
          <ArrowLeftRight className="size-3.5" strokeWidth={2.5} />
        </i>
        <div data-side="them">
          <span>He owes</span>
          <b>{RAJ.heOwes.what}</b>
          <em>{RAJ.heOwes.when}</em>
        </div>
      </section>

      <div className="m-actions">
        <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("memory-ask")}>
          Ask about {raj.first}
        </Press>
        <Press className="sm-btn sm-btn--dark">Remind me</Press>
      </div>

      <section className="d-sec">
        <h2>What Slick knows</h2>
        <div className="sm-glass m-list">
          {RAJ.facts.map((f, i) => (
            <Fragment key={f.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <Press className="m-row m-row--press" onPress={f.id === "rent" ? () => nav.go("memory-fact") : undefined}>
                <Mark origin={f} size={36} />
                <span className="min-w-0 flex-1">
                  <b>{f.text}</b>
                  <span>{f.from}</span>
                </span>
                <ChevronRight aria-hidden="true" className="m-row__go" />
              </Press>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Lately</h2>
        <ol className="m-line">
          {RAJ.recent.map((r) => (
            <li key={r.when}>
              <span className="m-line__when">{r.when}</span>
              <i aria-hidden="true" />
              <span className="m-line__what">{r.text}</span>
              <AppLogo name={r.logo} size={16} />
            </li>
          ))}
        </ol>
      </section>
    </MemPage>
  );
}

/* ---- One fact ---- */

const CONTROLS: {
  icon: GlassName;
  title: string;
  text: string;
  danger?: boolean;
}[] = [
  { icon: "pen", title: "Fix it", text: "Tell Slick what's actually true" },
  {
    icon: "lock",
    title: "Make it private",
    text: "Only shows when you search for it",
  },
  {
    icon: "remove",
    title: "Forget it",
    text: "Gone from memory and everywhere it was used",
    danger: true,
  },
];

export function MemoryFact() {
  const raj = PEOPLE.raj;

  return (
    <MemPage back="memory-person">
      <h1 className="d-title">{RENT.title}</h1>
      <p className="d-sub">
        <Face person={raj} ring={false} size={24} />
        About {raj.name}, your landlord
      </p>

      {/* The fact as it changed over time. Old values stay, with their dates. */}
      <section className="sm-glass m-step">
        <svg aria-hidden="true" fill="none" height="124" viewBox="0 0 314 124" width="314">
          <defs>
            <linearGradient id="m-step-fill" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#2c68ff" stopOpacity="0.42" />
              <stop offset="1" stopColor="#2c68ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="m-step-line" x1="0" x2="314" y1="0" y2="0">
              <stop stopColor="#8cb8ff" stopOpacity="0.5" />
              <stop offset="0.55" stopColor="#8cb8ff" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <path d="M0 78H214V40H314V104H0Z" fill="url(#m-step-fill)" />
          <path d="M0 104H314" stroke="rgb(255 255 255 / 0.1)" />
          <path d="M0 78H168" stroke="url(#m-step-line)" strokeLinecap="round" strokeWidth="2.5" />
          <path
            d="M168 78H214V40H312"
            stroke="url(#m-step-line)"
            strokeDasharray="1 6"
            strokeLinecap="round"
            strokeWidth="2.5"
          />
          <path d="M168 78V104M214 40V104" stroke="rgb(255 255 255 / 0.16)" strokeDasharray="2 4" />
          <circle cx="168" cy="78" fill="#05081a" r="5" stroke="#fff" strokeWidth="2" />
          <circle cx="214" cy="40" fill="rgb(140 184 255 / 0.28)" r="9" />
          <circle cx="214" cy="40" fill="#fff" r="4" />
          <text className="m-step__was" x="2" y="66">
            {RENT.was.value}
          </text>
          <text className="m-step__now" textAnchor="end" x="312" y="27">
            {RENT.now.value}
          </text>
          <text className="m-step__axis" x="0" y="120">
            Mar 2026
          </text>
          <text className="m-step__axis" textAnchor="middle" x="166" y="120">
            Today
          </text>
          <text className="m-step__axis" textAnchor="start" x="198" y="120">
            Mar 2027
          </text>
        </svg>
        <span className="m-step__change">{RENT.change}</span>
        <div className="m-step__from">
          <div>
            <Mark origin={{ logo: "googleDrive", from: "" }} size={28} />
            <span>
              <b>{RENT.was.from}</b>
              {RENT.was.since}
            </span>
          </div>
          <div>
            <Mark origin={{ logo: "whatsapp", from: "" }} size={28} />
            <span>
              <b>{RENT.now.from}</b>
              {RENT.now.since}
            </span>
          </div>
        </div>
      </section>

      <section className="d-sec">
        <h2>How Slick knows</h2>
        <div className="m-said">
          <Face person={raj} ring={false} size={30} />
          <p>{RENT.said}</p>
          <span>
            <AppLogo name="whatsapp" size={14} />
            {RENT.saidWhen}
          </span>
        </div>
      </section>

      <section className="d-sec">
        <h2>Used in</h2>
        <div className="m-chips">
          {RENT.usedIn.map((u) => (
            <span key={u} className="m-used">
              {u}
            </span>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Not right?</h2>
        <div className="sm-glass m-list">
          {CONTROLS.map((c, i) => (
            <Fragment key={c.title}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <Press className="m-row m-row--press" data-danger={c.danger || undefined}>
                <span className="b-chip" style={{ width: 36, height: 36 }}>
                  <Glass name={c.icon} size={20} tone={c.danger ? "mono" : "brand"} />
                </span>
                <span className="min-w-0 flex-1">
                  <b>{c.title}</b>
                  <span>{c.text}</span>
                </span>
                <ChevronRight aria-hidden="true" className="m-row__go" />
              </Press>
            </Fragment>
          ))}
        </div>
      </section>
    </MemPage>
  );
}

/* ---- New this week ---- */

type Verdict = "keep" | "fix" | "forget";

export function MemoryLearned() {
  const nav = useBoardNav();
  const [at, setAt] = useState(0);
  const [tally, setTally] = useState({ keep: 0, fix: 0, forget: 0 });
  /** The card on its way out, so it can fly off before the next one comes up. */
  const [leaving, setLeaving] = useState<Verdict | null>(null);

  const card = LEARNED[at];
  const left = LEARNED.length - at;

  const decide = (verdict: Verdict) => {
    if (leaving) return;
    setLeaving(verdict);
    window.setTimeout(() => {
      const next = { ...tally, [verdict]: tally[verdict] + 1 };
      setTally(next);
      setLeaving(null);
      setAt((n) => n + 1);
      Object.assign(review, {
        kept: next.keep,
        fixed: next.fix,
        forgotten: next.forget,
      });
    }, 260);
  };

  return (
    <MemPage
      back="memory"
      onBack={() => {
        review.carry = !card;
      }}
      right={
        <span className="m-seg">
          <span aria-hidden="true">
            {LEARNED.map((l, i) => (
              <i key={l.id} data-on={i < at || undefined} data-now={i === at || undefined} />
            ))}
          </span>
          <b className="tabular">{card ? `${at + 1} of ${LEARNED.length}` : "Done"}</b>
        </span>
      }
    >
      {card ? (
        <>
          <h1 className="d-title">Did I get this right?</h1>
          <p className="d-sub">New this week. Keep what&apos;s true, fix the rest.</p>

          <div className="m-deck" data-behind={Math.min(left - 1, 2)}>
            <article key={card.id} className="m-card" data-leaving={leaving ?? undefined}>
              <p className="b-where">
                <Mark origin={card} size={32} />
                <span className="min-w-0 flex-1 truncate">{card.from}</span>
              </p>
              <h2 className="b-ask">{card.fact}</h2>
              <p className="m-quote">
                “<Marked text={card.quote} />”
              </p>
              <div className="b-actions">
                <Press className="sm-btn sm-btn--dark m-forget" onPress={() => decide("forget")}>
                  Forget
                </Press>
                <Press className="sm-btn sm-btn--dark" onPress={() => decide("fix")}>
                  Fix
                </Press>
                <Press className="sm-btn sm-btn--primary b-yes" onPress={() => decide("keep")}>
                  Keep
                </Press>
              </div>
            </article>
          </div>

          <p className="m-fine m-fine--mid">Or swipe right to keep, left to forget.</p>

          {left > 1 ? (
            <section className="d-sec">
              <h2>Up next</h2>
              <div className="sm-glass m-list m-next">
                {LEARNED.slice(at + 1).map((l, i) => (
                  <Fragment key={l.id}>
                    {i > 0 ? <div className="sm-rule" /> : null}
                    <div className="m-row">
                      <Mark origin={l} size={32} />
                      <span className="min-w-0 flex-1">
                        <b>{l.fact}</b>
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </section>
          ) : null}
        </>
      ) : (
        <section className="m-alldone">
          <span aria-hidden="true" className="b-tick">
            <Check className="size-6" strokeWidth={3} />
          </span>
          <h1 className="d-title">All checked.</h1>
          <p className="d-sub">Thanks. I&apos;ll only use what you kept.</p>
          <div className="m-score">
            <div>
              <b className="tabular">{tally.keep}</b>
              <span>kept</span>
            </div>
            <div>
              <b className="tabular">{tally.fix}</b>
              <span>to fix</span>
            </div>
            <div>
              <b className="tabular">{tally.forget}</b>
              <span>forgotten</span>
            </div>
          </div>
          <Press
            className="sm-btn sm-btn--primary w-full"
            onPress={() => {
              review.carry = true;
              nav.go("memory");
            }}
          >
            Back to Memory
          </Press>
        </section>
      )}
    </MemPage>
  );
}
