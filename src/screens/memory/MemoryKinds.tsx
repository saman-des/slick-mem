import { Fragment, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { ChevronRight } from "lucide-react";

import { useBoardNav } from "../../board/nav.tsx";
import "../home/brief.css";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { AppLogo } from "../setup/logos.tsx";
import { KINDS } from "./data.ts";
import "./memory.css";
import "./memory-more.css";
import { DOCS, DOC_TOTAL, MONTH, PLACES, PLACE_TOTAL, PLANS, SHEETS, TRIP, type DocKind } from "./more.ts";
import { Mark, Marked, MemPage, Pick } from "./parts.tsx";

/**
 * The other three kinds round the globe (People has its own file):
 *
 *   MemoryPlans      the month, lit where something is planned
 *   MemoryDocuments  the pages themselves, with the date Slick read on each
 *   MemoryPlaces     a map with home in the middle
 */

/* ---- Plans ---- */

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];

export function MemoryPlans() {
  /** A day picked on the calendar, or none for everything coming up. */
  const [day, setDay] = useState<number | null>(null);

  const cells: (number | null)[] = [
    ...Array.from({ length: MONTH.lead }, () => null),
    ...Array.from({ length: MONTH.days }, (_, i) => i + 1),
  ];
  const listed = new Set(PLANS.map((p) => p.day));
  const shown = day ? PLANS.filter((p) => p.day === day) : PLANS;
  const total = KINDS.find((k) => k.id === "plans")?.count;

  return (
    <MemPage back="memory">
      <h1 className="d-title">Plans</h1>
      <p className="d-sub">{total} plans, read from your calendar, chats and email.</p>

      {/* The month. A dot of light for each plan on a day. */}
      <section aria-label={MONTH.name} className="sm-glass m-month">
        <header>
          <b>{MONTH.name}</b>
          <span>{Object.keys(MONTH.busy).length} days with plans</span>
        </header>
        <div aria-hidden="true" className="m-month__week">
          {WEEK.map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
        <div className="m-month__grid">
          {cells.map((d, i) => {
            if (!d) return <span key={`gap${i}`} />;
            const dots = MONTH.busy[d] ?? 0;
            const state = {
              "data-today": d === MONTH.today || undefined,
              "data-past": d < MONTH.today || undefined,
              "data-on": d === day || undefined,
            };
            const inside = (
              <>
                <span className="tabular">{d}</span>
                <i aria-hidden="true">
                  {Array.from({ length: dots }, (_, n) => (
                    <u key={n} />
                  ))}
                </i>
              </>
            );
            return listed.has(d) ? (
              <Press
                key={d}
                aria-label={`December ${d}, ${dots} ${dots === 1 ? "plan" : "plans"}`}
                aria-pressed={d === day}
                className="m-day"
                onPress={() => setDay(d === day ? null : d)}
                {...state}
              >
                {inside}
              </Press>
            ) : (
              <span key={d} className="m-day" {...state}>
                {inside}
              </span>
            );
          })}
        </div>
      </section>

      <section className="d-sec">
        <div className="m-sechead">
          <h2>{day ? `${MONTH.name} ${day}` : "Coming up"}</h2>
          {day ? (
            <Press className="m-link" onPress={() => setDay(null)}>
              Show all
            </Press>
          ) : null}
        </div>
        <div className="sm-glass m-list">
          {shown.map((p, i) => (
            <Fragment key={p.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row">
                <span className="m-leaf" data-today={p.day === MONTH.today || undefined}>
                  <span>{p.day === MONTH.today ? "Today" : p.week}</span>
                  <b className="tabular">{p.date}</b>
                </span>
                <span className="min-w-0 flex-1">
                  <b>{p.title}</b>
                  <span>{p.note}</span>
                </span>
                <AppLogo name={p.logo} size={18} />
              </div>
            </Fragment>
          ))}
        </div>
      </section>
    </MemPage>
  );
}

/* ---- Documents ---- */

const DOC_KINDS: DocKind[] = ["Home", "ID", "Car", "Money", "Health"];
const TILT = [-2, 1.5, -1];

export function MemoryDocuments() {
  const [kind, setKind] = useState<"All" | DocKind>("All");
  const shown = DOCS.filter((d) => kind === "All" || d.kind === kind);

  return (
    <MemPage back="memory">
      <h1 className="d-title">Documents</h1>
      <p className="d-sub">{DOC_TOTAL} files. Three have a date coming up.</p>

      {/* The pages themselves, each with the date Slick read on it. */}
      <div className="m-sheets">
        {SHEETS.map((s, i) => (
          <figure key={s.id} className="m-sheet" data-soon={s.soon || undefined}>
            <div className="m-sheet__lift" style={{ rotate: `${TILT[i]}deg` }}>
              <div className="m-sheet__page">
                <span className="m-sheet__logo">
                  <AppLogo name={s.logo} size={13} />
                </span>
                <i className="m-sheet__head" style={{ width: "56%" }} />
                <i style={{ width: "92%" }} />
                <i style={{ width: "78%" }} />
                <p>
                  <Marked text={s.text} />
                </p>
                <i style={{ width: "88%" }} />
                <i style={{ width: "62%" }} />
              </div>
            </div>
            <figcaption>
              <b className="tabular">{s.days}</b>
              <span>{s.name}</span>
              <em>{s.what}</em>
            </figcaption>
          </figure>
        ))}
      </div>

      <section className="d-sec">
        <Pick
          label="Kind of document"
          options={[
            { id: "All" as const, label: "All", count: DOC_TOTAL },
            ...DOC_KINDS.map((k) => ({ id: k, label: k })),
          ]}
          value={kind}
          onChange={setKind}
        />
        <div className="sm-glass m-list m-list--after">
          {shown.map((d, i) => (
            <Fragment key={d.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row">
                <Mark origin={d} size={36} />
                <span className="min-w-0 flex-1">
                  <b>{d.name}</b>
                  <span>
                    {d.kind} · {d.line}
                  </span>
                </span>
                {d.days ? (
                  <span className="m-owe tabular" data-kind={d.days < 45 ? "you-owe" : "reach-out"}>
                    {d.days} days
                  </span>
                ) : null}
              </div>
            </Fragment>
          ))}
        </div>
        <p className="m-fine">A date inside a document becomes a reminder on its own.</p>
      </section>
    </MemPage>
  );
}

/* ---- Places ---- */

/** The map is 350 by 268, home at its centre. */
const HOME: [number, number] = [175, 134];
const REACH = 120;
const RINGS = [
  { far: 1 / 3, label: "1 mi" },
  { far: 2 / 3, label: "5 mi" },
  { far: 1, label: "20 mi" },
];

const spot = ([deg, far]: [number, number]): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [HOME[0] + Math.cos(a) * far * REACH, HOME[1] + Math.sin(a) * far * REACH];
};

export function MemoryPlaces() {
  const nav = useBoardNav();
  const soon = PLACES.filter((p) => p.next);
  const usual = PLACES.filter((p) => !p.next);

  return (
    <MemPage back="memory">
      <h1 className="d-title">Places</h1>
      <p className="d-sub">{PLACE_TOTAL} places, with home in the middle.</p>

      {/* Not a street map: how far each place is from home, and which way. */}
      <section aria-label="Places round home" className="m-map">
        <div aria-hidden="true" className="m-map__sweep" data-live={nav.live || undefined} />
        <svg aria-hidden="true" fill="none" height="268" viewBox="0 0 350 268" width="350">
          {RINGS.map((r) => (
            <circle
              key={r.label}
              cx={HOME[0]}
              cy={HOME[1]}
              r={r.far * REACH}
              stroke="rgb(170 205 255 / 0.2)"
              strokeDasharray={r.far === 1 ? undefined : "2 6"}
              strokeLinecap="round"
            />
          ))}
          {soon.map((p) => {
            const [x, y] = spot(p.at);
            return <line key={p.id} stroke="rgb(170 205 255 / 0.34)" x1={HOME[0]} x2={x} y1={HOME[1]} y2={y} />;
          })}
          {RINGS.map((r) => (
            <text key={r.label} className="m-map__ring" textAnchor="middle" x={HOME[0]} y={HOME[1] + r.far * REACH + 4}>
              {r.label}
            </text>
          ))}
          {PLACES.map((p) => {
            const [x, y] = spot(p.at);
            return p.next ? (
              <g key={p.id}>
                <circle cx={x} cy={y} fill="rgb(90 150 255 / 0.3)" r="9" />
                <circle cx={x} cy={y} fill="#fff" r="4" />
              </g>
            ) : (
              <circle key={p.id} cx={x} cy={y} fill="#0b1436" r="4" stroke="rgb(140 184 255 / 0.8)" strokeWidth="1.5" />
            );
          })}
        </svg>
        {PLACES.map((p) => {
          const [x, y] = spot(p.at);
          return (
            <span
              key={p.id}
              className="m-pin"
              data-next={p.next || undefined}
              data-side={p.side}
              style={p.side === "left" ? { right: 350 - x + 12, top: y } : { left: x + 12, top: y }}
            >
              {p.name}
            </span>
          );
        })}
        <span className="m-map__home">
          <Glass name="home" size={20} tone="mono" />
        </span>
      </section>

      <section className="d-sec">
        <h2>Going soon</h2>
        <div className="sm-glass m-list">
          {soon.map((p, i) => (
            <Fragment key={p.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row">
                <span className="b-chip" style={{ width: 36, height: 36 }}>
                  <Glass name={p.icon} size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <b>{p.name}</b>
                  <span>{p.line}</span>
                </span>
                <span className="m-amount tabular" data-quiet="">
                  {p.miles}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Regular</h2>
        <div className="sm-glass m-list">
          {usual.map((p, i) => (
            <Fragment key={p.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row">
                <span className="b-chip" style={{ width: 36, height: 36 }}>
                  <Glass name={p.icon} size={20} tone="dim" />
                </span>
                <span className="min-w-0 flex-1">
                  <b>{p.name}</b>
                  <span>{p.line}</span>
                </span>
                <span className="m-amount tabular" data-quiet="">
                  {p.miles}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Trips</h2>
        <Press className="m-go">
          <span className="b-chip" style={{ width: 40, height: 40 }}>
            <Glass name="earth" size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <b>{TRIP.name}</b>
            <span>
              {TRIP.when}. {TRIP.note}
            </span>
          </span>
          <ChevronRight aria-hidden="true" className="m-ic opacity-60" />
        </Press>
      </section>
    </MemPage>
  );
}
