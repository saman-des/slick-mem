import { Fragment, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { ChevronRight } from "lucide-react";

import "../home/brief.css";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { DONE } from "./data.ts";
import "./memory.css";
import "./memory-more.css";
import { DEEDS, DEED_WEEK, PACK_RUNS, PACK_TOTAL, type By } from "./more.ts";
import { Mark, MemPage, Pick } from "./parts.tsx";

/**
 * What Slick has done on your behalf:
 *
 *   MemoryDid    every action, who decided it, and Undo where the app allows
 *   MemoryPacks  every pack run this month, by pack
 *
 * On the Memory tab each action is one dot. Here the same dots are stacked by
 * day, filled when you approved it and hollow when Slick did it on its own.
 */

/* ---- What Slick did ---- */

export function MemoryDid() {
  const [by, setBy] = useState<"all" | By>("all");
  const [undone, setUndone] = useState<string[]>([]);

  const groups = DEEDS.map((g) => ({
    ...g,
    items: g.items.filter((d) => by === "all" || d.by === by),
  })).filter((g) => g.items.length);
  const flip = (id: string) => setUndone((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <MemPage back="memory">
      <h1 className="d-title">What Slick did</h1>
      <p className="d-sub">
        {DONE.total} things {DONE.since}. Undo wherever the app allows it.
      </p>

      <div className="m-gap">
        <Pick
          label="Who decided"
          options={[
            { id: "all" as const, label: "All", count: DEED_WEEK.all },
            { id: "you" as const, label: "You approved", count: DEED_WEEK.you },
            { id: "own" as const, label: "On its own", count: DEED_WEEK.own },
          ]}
          value={by}
          onChange={setBy}
        />
      </div>

      {/* Last week, a dot for each thing done. Filled: you approved it. Hollow: Slick did it on its own. */}
      <section aria-label={`${DEED_WEEK.range}: ${DEED_WEEK.all} things done`} className="sm-glass m-week">
        <header>
          <b>{DEED_WEEK.range}</b>
          <span className="m-key">
            <i data-by="you" />
            You approved
            <i data-by="own" />
            On its own
          </span>
        </header>
        <div aria-hidden="true" className="m-stacks" data-show={by}>
          {DEED_WEEK.days.map((d, n) => (
            <span key={n}>
              <span className="m-stack">
                {Array.from({ length: d.all }, (_, i) => (
                  <i key={i} data-by={i < d.you ? "you" : "own"} />
                ))}
              </span>
              <em>{d.d}</em>
            </span>
          ))}
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.day} className="d-sec">
          <h2>{g.day}</h2>
          <div className="sm-glass m-list">
            {g.items.map((d, i) => {
              const off = undone.includes(d.id);
              return (
                <Fragment key={d.id}>
                  {i > 0 ? <div className="sm-rule" /> : null}
                  <div className="m-row" data-undone={off || undefined}>
                    <Mark origin={{ logo: d.logo, from: "" }} size={36} />
                    <span className="min-w-0 flex-1">
                      <b>{d.text}</b>
                      <span className="m-by">
                        <i data-by={d.by} />
                        {d.by === "you" ? "You approved" : "On its own"} · {d.when}
                      </span>
                    </span>
                    {d.undo ? (
                      <Press className="m-undo" onPress={() => flip(d.id)}>
                        {off ? "Redo" : "Undo"}
                      </Press>
                    ) : null}
                  </div>
                </Fragment>
              );
            })}
          </div>
        </section>
      ))}

      <p className="m-fine">Messages and money are never done on their own. Those always wait for you.</p>
    </MemPage>
  );
}

/* ---- Pack history ---- */

/** The ring: radius, the line's width, and the space left between two arcs. */
const R = 76;
const WIDE = 14;
const ROUND = 2 * Math.PI * R;
const SPACE = WIDE + 5;
/** Brightest for the pack used most, fading for the rest. */
const TONE = [
  "url(#m-ring-top)",
  "rgb(140 184 255 / 0.9)",
  "rgb(140 184 255 / 0.62)",
  "rgb(140 184 255 / 0.42)",
  "rgb(140 184 255 / 0.28)",
];
const KEY = [
  "#cfe2ff",
  "rgb(140 184 255 / 0.9)",
  "rgb(140 184 255 / 0.62)",
  "rgb(140 184 255 / 0.42)",
  "rgb(140 184 255 / 0.28)",
];

export function MemoryPacks() {
  const room = ROUND - SPACE * PACK_RUNS.length;
  let from = 0;
  const arcs = PACK_RUNS.map((p) => {
    const length = Math.max((p.runs / PACK_TOTAL.runs) * room, 1);
    const arc = { id: p.id, length, from };
    from += length + SPACE;
    return arc;
  });

  return (
    <MemPage back="memory">
      <h1 className="d-title">Pack history</h1>
      <p className="d-sub">Every pack run is kept. Open one to go back to that moment.</p>

      {/* This month's runs as one ring, a piece for each pack. */}
      <section aria-label={`${PACK_TOTAL.runs} pack runs this month`} className="m-ring">
        <svg aria-hidden="true" fill="none" height="200" viewBox="0 0 200 200" width="200">
          <defs>
            <linearGradient id="m-ring-top" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#ffffff" />
              <stop offset="0.45" stopColor="#8cb8ff" />
              <stop offset="1" stopColor="#2c68ff" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r={R} stroke="rgb(255 255 255 / 0.05)" strokeWidth={WIDE} />
          {arcs.map((a, i) => (
            <circle
              key={a.id}
              className={i === 0 ? "m-ring__top" : undefined}
              cx="100"
              cy="100"
              r={R}
              stroke={TONE[i]}
              strokeDasharray={`${a.length} ${ROUND}`}
              strokeDashoffset={-(a.from + WIDE / 2)}
              strokeLinecap="round"
              strokeWidth={WIDE}
              transform="rotate(-90 100 100)"
            />
          ))}
        </svg>
        <div className="m-ring__mid">
          <b className="tabular">{PACK_TOTAL.runs}</b>
          <span>pack runs in December</span>
        </div>
      </section>

      <div className="m-pair">
        <div>
          <b>{PACK_TOTAL.back}</b>
          <span>given back to you</span>
        </div>
        <div>
          <b>{PACK_TOTAL.most}</b>
          <span>used most</span>
        </div>
      </div>

      <section className="d-sec">
        <h2>By pack</h2>
        <div className="sm-glass m-list">
          {PACK_RUNS.map((p, i) => (
            <Fragment key={p.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <Press className="m-row m-row--press">
                <span className="b-chip m-keyed" style={{ width: 36, height: 36, ["--key" as string]: KEY[i] }}>
                  <Glass name={p.icon} size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <b>{p.name}</b>
                  <span>{p.line}</span>
                </span>
                <span className="m-amount tabular">{p.runs}</span>
                <ChevronRight aria-hidden="true" className="m-row__go" />
              </Press>
            </Fragment>
          ))}
        </div>
      </section>

      <p className="m-fine">Run any of them again from Packs.</p>
    </MemPage>
  );
}
