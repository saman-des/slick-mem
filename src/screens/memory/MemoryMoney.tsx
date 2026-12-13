import { Fragment, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Check, ChevronDown } from "lucide-react";

import { useBoardNav } from "../../board/nav.tsx";
import "../home/brief.css";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { AppLogo } from "../setup/logos.tsx";
import "./memory.css";
import "./memory-more.css";
import { BILLS, BILLS_TOTAL, PAID, SUBS, UNUSED, money, type Sub } from "./more.ts";
import { Mark, MemPage } from "./parts.tsx";

/**
 * Money in memory: what repeats (subscriptions) and what is due (bills).
 * One screen with two sides, so the two tiles on the Memory tab open the same
 * place. The Pay button on a bill goes to the Face ID screen that Home uses.
 */

type Side = "subs" | "bills";
const SCREEN: Record<Side, string> = {
  subs: "memory-subscriptions",
  bills: "memory-bills",
};

export function MemoryMoney({ side = "subs" }: { side?: Side }) {
  const nav = useBoardNav();
  const [at, setAt] = useState<Side>(side);

  const pick = (next: Side) => {
    setAt(next);
    if (nav.live && nav.has(SCREEN[next])) nav.go(SCREEN[next]);
  };

  return (
    <MemPage
      back="memory"
      right={
        <div aria-label="Money" className="sm-switch m-tabs" data-at={at === "subs" ? 0 : 1} role="group">
          <span aria-hidden="true" className="sm-switch__thumb" />
          <Press aria-pressed={at === "subs"} className="sm-switch__opt" onPress={() => pick("subs")}>
            Subscriptions
          </Press>
          <Press aria-pressed={at === "bills"} className="sm-switch__opt" onPress={() => pick("bills")}>
            Bills
          </Press>
        </div>
      }
    >
      {at === "subs" ? <Subscriptions /> : <Bills />}
    </MemPage>
  );
}

/* ---- Subscriptions ---- */

/** The bubbles were laid out in a box 248 wide; this centres that box in the screen. */
const SHIFT = 51;

function Subscriptions() {
  const [verdict, setVerdict] = useState<"cancel" | "keep" | null>(null);
  const [all, setAll] = useState(false);

  const left = SUBS.filter((s) => !(verdict === "cancel" && s.id === UNUSED.id));
  const total = left.reduce((sum, s) => sum + s.price, 0);
  const rows = all ? SUBS : SUBS.slice(0, 5);

  return (
    <>
      <section className="m-answer m-money">
        <h1 className="tabular">${Math.round(total)}</h1>
        <p>
          a month, across {left.length} subscriptions. <b data-good="">$18 less</b> since Hulu went.
        </p>
      </section>

      {/* One circle for each subscription. The bigger the circle, the more it costs. */}
      <div aria-label="Subscriptions by cost" className="m-bubbles" role="img">
        {SUBS.map((s) => (
          <span
            key={s.id}
            className="m-bubble"
            data-flag={s.id === UNUSED.id || undefined}
            data-gone={(verdict === "cancel" && s.id === UNUSED.id) || undefined}
            style={{
              left: s.x - s.r + SHIFT,
              top: s.y - s.r,
              width: s.r * 2,
              height: s.r * 2,
            }}
          >
            <Logo size={Math.round(s.r * (s.r > 30 ? 0.64 : 0.86))} sub={s} />
            {s.r > 30 ? <b className="tabular">{money(s.price)}</b> : null}
          </span>
        ))}
      </div>

      {verdict ? (
        <div className="m-done" data-quiet={verdict === "keep" || undefined} role="status">
          <Check className="size-4 shrink-0" strokeWidth={3} />
          <span>
            {verdict === "cancel"
              ? "Cancel email written. It waits for your OK in Home."
              : "Keeping Audible. I won't ask again this year."}
          </span>
          <Press className="m-link" onPress={() => setVerdict(null)}>
            Undo
          </Press>
        </div>
      ) : (
        <article className="m-drop">
          <p className="b-where">
            <Mark origin={{ logo: "audible", from: "" }} size={32} />
            <span>
              {UNUSED.name} · {UNUSED.price} a month
            </span>
          </p>
          <h2 className="b-ask">Still using {UNUSED.name}?</h2>
          <p className="b-detail">
            Nothing played since {UNUSED.since}. I can open the cancel page and write the email. Nothing is sent without
            your OK.
          </p>
          <div className="b-actions">
            <Press className="sm-btn sm-btn--dark" onPress={() => setVerdict("keep")}>
              Keep it
            </Press>
            <Press className="sm-btn sm-btn--primary b-yes" onPress={() => setVerdict("cancel")}>
              Cancel {UNUSED.name}
            </Press>
          </div>
        </article>
      )}

      <section className="d-sec">
        <h2>Next to renew</h2>
        <div className="sm-glass m-list">
          {rows.map((s, i) => (
            <Fragment key={s.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row">
                <Mark origin={{ logo: s.logo, icon: s.icon, from: "" }} size={36} />
                <span className="min-w-0 flex-1">
                  <b>{s.name}</b>
                  <span>Renews {s.renews}</span>
                </span>
                {s.id === UNUSED.id ? (
                  <span className="m-owe" data-kind="you-owe">
                    Unused
                  </span>
                ) : null}
                <span className="m-amount tabular">{money(s.price)}</span>
              </div>
            </Fragment>
          ))}
        </div>
        {all ? null : (
          <Press className="m-all" onPress={() => setAll(true)}>
            All {SUBS.length} subscriptions
            <ChevronDown aria-hidden="true" className="size-4" />
          </Press>
        )}
      </section>

      <section className="d-sec">
        <h2>Stopped</h2>
        <div className="sm-glass m-list">
          <div className="m-row" data-undone="">
            <Mark origin={{ logo: "hulu", from: "" }} size={36} />
            <span className="min-w-0 flex-1">
              <b>Hulu</b>
              <span>Cancelled Thursday, unused for 3 months</span>
            </span>
            <span className="m-amount tabular">$17.99</span>
          </div>
        </div>
      </section>

      <p className="m-fine">Found in your email receipts and the App Store. Connect a bank to catch the rest.</p>
    </>
  );
}

function Logo({ sub, size }: { sub: Sub; size: number }) {
  return sub.logo ? <AppLogo name={sub.logo} size={size} /> : <Glass name={sub.icon ?? "money"} size={size} />;
}

/* ---- Bills ---- */

/** The line of days: 35 of them, 9px apart, starting today. */
const DAY = 9;
const LEFT = 6;
const FLOOR = 96;
const MONDAYS = [2, 9, 16, 23, 30];

function Bills() {
  const nav = useBoardNav();

  return (
    <>
      <section className="m-answer m-money">
        <h1 className="tabular">{BILLS_TOTAL}</h1>
        <p>
          due in the next five weeks. <b>Con Edison is first</b>, on Monday.
        </p>
      </section>

      {/* Five weeks on one line. Each bill stands on its day; taller means bigger. */}
      <section aria-label="The next five weeks" className="sm-glass m-due">
        <svg aria-hidden="true" fill="none" height="124" viewBox="0 0 318 124" width="318">
          <path d={`M${LEFT} ${FLOOR}H312`} stroke="rgb(255 255 255 / 0.12)" />
          {Array.from({ length: 35 }, (_, d) => (
            <path
              key={d}
              d={`M${LEFT + d * DAY} ${FLOOR}v${MONDAYS.includes(d) ? -7 : -3}`}
              stroke={`rgb(190 215 255 / ${MONDAYS.includes(d) ? 0.5 : 0.24})`}
              strokeLinecap="round"
            />
          ))}
          {BILLS.map((b) => {
            const x = LEFT + b.day * DAY;
            const top = FLOOR - 24 - b.size * 44;
            const r = 4 + b.size * 4;
            return (
              <g key={b.id} data-soon={b.soon || undefined}>
                <path className="m-due__stem" d={`M${x} ${FLOOR}V${top}`} />
                <circle className="m-due__halo" cx={x} cy={top} r={r + 5} />
                <circle className="m-due__dot" cx={x} cy={top} r={r} />
                <text
                  className="m-due__amount"
                  textAnchor={b.day < 4 ? "start" : b.day > 30 ? "end" : "middle"}
                  x={b.day < 4 ? x - 8 : b.day > 30 ? x + 9 : x}
                  y={top - r - 9}
                >
                  {b.amount}
                </text>
              </g>
            );
          })}
          <circle cx={LEFT} cy={FLOOR} fill="#fff" r="3.5" />
          <text className="m-due__axis" x="0" y="118">
            Today
          </text>
          <text className="m-due__axis" textAnchor="middle" x={LEFT + 20 * DAY} y="118">
            Jan 1
          </text>
          <text className="m-due__axis" textAnchor="end" x="318" y="118">
            Jan 15
          </text>
        </svg>
      </section>

      <section className="d-sec">
        <h2>Coming up</h2>
        <div className="sm-glass m-list">
          {BILLS.map((b, i) => (
            <Fragment key={b.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row" data-soon={b.soon || undefined}>
                <span className="b-chip" style={{ width: 36, height: 36 }}>
                  <Glass name={b.icon} size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <b>{b.name}</b>
                  <span>{b.when}</span>
                </span>
                <span className="m-amount tabular">{b.amount}</span>
                {b.soon ? (
                  <Press
                    className="sm-btn sm-btn--primary m-pay"
                    onPress={nav.has("home-pay") ? () => nav.go("home-pay") : undefined}
                  >
                    Pay
                  </Press>
                ) : null}
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Paid</h2>
        <div className="sm-glass m-list">
          {PAID.map((b, i) => (
            <Fragment key={b.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row">
                <span className="b-chip" style={{ width: 36, height: 36 }}>
                  <Glass name={b.icon} size={20} tone="dim" />
                </span>
                <span className="min-w-0 flex-1">
                  <b>{b.name}</b>
                  <span>{b.when}</span>
                </span>
                <span className="m-amount tabular" data-quiet="">
                  {b.amount}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <p className="m-fine">Nothing is paid on its own. Money always needs Face ID.</p>
    </>
  );
}
