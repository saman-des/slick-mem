import { useEffect, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { ArrowUp, ArrowUpRight, Check } from "lucide-react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "../home/brief.css";
import { Dock } from "../home/Dock.tsx";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { AppLogo } from "../setup/logos.tsx";
import { DONE, KINDS, LEARNED, MONEY, SHARING, SUGGESTIONS, review } from "./data.ts";
import { FEEDS, FEED_TOTAL, PACK_RUNS, PACK_TOTAL, TALK_TOTAL } from "./more.ts";
import { Sec } from "./parts.tsx";
import { Globe } from "./Globe.tsx";
import "./memory.css";

/**
 * Memory: everything Slick knows, in one place.
 *
 * The globe is the memory built during setup. Each dot is something Slick
 * remembers, and the four kinds it counted then (people, plans, documents,
 * places) sit around it as the way in, with the ask bar under them. Then four
 * titled parts: this week's new facts, money, what Slick did, and what comes
 * into the memory and goes out of it.
 *
 * Every pill and tile opens its own screen. Sample content only.
 */

/** Where each kind sits round the globe, and the point on the globe its line runs to. */
const SPOTS: Record<string, { pill: string; line: [number, number, number, number] }> = {
  people: { pill: "left-0 top-[10px]", line: [78, 60, 124, 98] },
  plans: { pill: "right-0 top-[34px]", line: [272, 84, 232, 108] },
  documents: { pill: "left-0 top-[208px]", line: [84, 208, 124, 184] },
  places: { pill: "right-0 top-[232px]", line: [270, 232, 224, 196] },
};

const MONTHS = ["J", "A", "S", "O", "N", "D"];

export function Memory() {
  const nav = useBoardNav();
  const go = (id: string) => (nav.has(id) ? () => nav.go(id) : undefined);

  // Coming back from the weekly check, the card shows how it went. Opened any other way, it starts fresh.
  const [checked] = useState(() => nav.live && review.carry);
  useEffect(() => {
    review.carry = false;
  }, []);
  const top = Math.max(...MONEY.months);

  return (
    <PhoneFrame
      backdrop={
        <>
          <div className="m-space" />
          <div className="sm-grain" />
        </>
      }
      className="sm home-a brief mem"
      floating={<Dock active="memory" />}
    >
      <div className="flex flex-col px-5 pb-40 pt-1">
        <header className="m-head">
          <h1 className="m-title">Memory</h1>
          <span className="m-sync">
            <i aria-hidden="true" />
            Synced 2 min ago
          </span>
        </header>

        {/* The memory itself, with its four kinds around it. */}
        <section aria-label="What Slick remembers" className="m-hero">
          <div aria-hidden="true" className="m-stars" />
          <svg
            aria-hidden="true"
            className="m-hero__rings"
            fill="none"
            height="290"
            overflow="visible"
            viewBox="0 0 350 290"
            width="350"
          >
            <ellipse
              cx="175"
              cy="146"
              rx="178"
              ry="62"
              stroke="rgb(190 215 255 / 0.2)"
              transform="rotate(-14 175 146)"
            />
            <ellipse
              cx="175"
              cy="146"
              rx="128"
              ry="42"
              stroke="rgb(190 215 255 / 0.16)"
              strokeDasharray="2 6"
              strokeLinecap="round"
              transform="rotate(-14 175 146)"
            />
          </svg>
          <Globe size={180} spin={nav.live} />
          <svg aria-hidden="true" className="m-hero__lines" fill="none" height="290" viewBox="0 0 350 290" width="350">
            {KINDS.map((k) => {
              const [x1, y1, x2, y2] = SPOTS[k.id].line;
              return (
                <g key={k.id}>
                  <line stroke="rgb(205 225 255 / 0.5)" strokeWidth="1" x1={x1} x2={x2} y1={y1} y2={y2} />
                  <circle cx={x2} cy={y2} fill="rgb(140 184 255 / 0.3)" r="6" />
                  <circle cx={x2} cy={y2} fill="#fff" r="2.5" />
                </g>
              );
            })}
          </svg>
          {KINDS.map((k) => (
            <Press key={k.id} className={`m-kind ${SPOTS[k.id].pill}`} onPress={go(k.to)}>
              <span className="m-kind__icon">
                <Glass name={k.icon} size={20} />
              </span>
              <span className="m-kind__text">
                <b className="tabular">{k.count}</b>
                <span>{k.label}</span>
              </span>
            </Press>
          ))}
        </section>

        {/* Asking is the main thing people do here, so it sits in thumb reach. */}
        <Press className="m-ask" onPress={go("memory-ask")}>
          <Glass name="search" size={22} />
          <span className="m-ask__hint">Ask your past</span>
          <span aria-hidden="true" className="m-ask__go">
            <ArrowUp className="size-4" strokeWidth={2.75} />
          </span>
        </Press>
        <div className="m-suggest">
          {SUGGESTIONS.map((q, i) => (
            <Press key={q} className="m-sugg" onPress={i === 0 ? go("memory-ask") : undefined}>
              {q}
            </Press>
          ))}
        </div>

        {/* What Slick learned this week, waiting to be checked. */}
        <Sec title="This week">
          <Press className="m-new" onPress={go("memory-learned")}>
            <span aria-hidden="true" className="m-new__deck">
              <i />
              <i />
              <i>{checked ? <Check className="size-4" strokeWidth={3} /> : LEARNED.length}</i>
            </span>
            <span className="m-new__text">
              <b>{checked ? "This week is checked" : `${LEARNED.length} new this week`}</b>
              <span>
                {checked
                  ? `${review.kept} kept, ${review.fixed + review.forgotten} changed`
                  : "Car insurance and 4 more"}
              </span>
            </span>
            <span className="m-new__go" data-quiet={checked || undefined}>
              {checked ? "Again" : "Check"}
            </span>
          </Press>
        </Sec>

        <Sec title="Money">
          <div className="m-bento">
            <Press className="m-tile" onPress={go("memory-subscriptions")}>
              <span className="m-tile__top">
                Subscriptions
                <i aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
                </i>
              </span>
              <span className="m-big">
                <b className="tabular">{MONEY.monthly}</b>
                <span>a month</span>
              </span>
              <span aria-hidden="true" className="m-bars">
                {MONEY.months.map((m, i) => (
                  <span key={MONTHS[i]}>
                    <i
                      data-now={i === MONEY.months.length - 1 || undefined}
                      style={{
                        height: Math.round(10 + ((m - 130) / (top - 130)) * 40),
                      }}
                    />
                    {MONTHS[i]}
                  </span>
                ))}
              </span>
              <span className="m-tile__note">{MONEY.note}</span>
            </Press>

            <Press className="m-tile" onPress={go("memory-bills")}>
              <span className="m-tile__top">
                Bills
                <i aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
                </i>
              </span>
              <span className="m-big">
                <b className="tabular">{MONEY.bills.length}</b>
                <span>due soon</span>
              </span>
              <span className="m-bills">
                {MONEY.bills.map((b, i) => (
                  <span key={b.who} data-next={i === 0 || undefined}>
                    <b>{b.who}</b>
                    <span className="tabular">{b.amount}</span>
                    <em>{b.when}</em>
                  </span>
                ))}
              </span>
            </Press>
          </div>
        </Sec>

        <Sec title="What Slick did">
          <div className="m-bento">
            {/* One dot for each thing Slick has done. The bright ones are this week's. */}
            <Press className="m-tile m-tile--wide" onPress={go("memory-did")}>
              <span className="m-did">
                <span className="m-big">
                  <b className="tabular">{DONE.total}</b>
                  <span>
                    done for you
                    <br />
                    {DONE.since}
                  </span>
                </span>
                <svg aria-hidden="true" className="m-dots" height="56" viewBox="0 0 146 56" width="146">
                  {Array.from({ length: DONE.total }, (_, i) => (
                    <circle
                      key={i}
                      cx={3 + Math.floor(i / 8) * 8.2}
                      cy={3.5 + (i % 8) * 7}
                      data-week={i >= DONE.total - DONE.week || undefined}
                      r="2.2"
                    />
                  ))}
                </svg>
              </span>
              <span className="m-tile__note">
                <b>{DONE.week} this week.</b> Every one can be looked up, most can be undone.
              </span>
            </Press>

            {/* Every talk with Slick: you and it, side by side. */}
            <Press className="m-tile" onPress={go("memory-chats")}>
              <span className="m-tile__top">
                Chats
                <i aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
                </i>
              </span>
              <span className="m-big">
                <b className="tabular">{TALK_TOTAL}</b>
                <span>talks</span>
              </span>
              <span aria-hidden="true" className="m-share__logos m-io">
                <span className="b-chip m-io__face">
                  <img alt="" src="/avatars/alex.jpg" />
                </span>
                <span className="b-chip m-io__slick">
                  <Glass name="assistant" size={16} tone="mono" />
                </span>
              </span>
              <span className="m-tile__note">Every talk with Slick</span>
            </Press>

            <Press className="m-tile" onPress={go("memory-packs")}>
              <span className="m-tile__top">
                Pack runs
                <i aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
                </i>
              </span>
              <span className="m-big">
                <b className="tabular">{PACK_TOTAL.runs}</b>
                <span>this month</span>
              </span>
              <span className="m-share__logos m-io">
                {PACK_RUNS.slice(0, 3).map((p) => (
                  <span key={p.id} className="b-chip">
                    <Glass name={p.icon} size={17} />
                  </span>
                ))}
              </span>
              <span className="m-tile__note">{PACK_TOTAL.most} used most</span>
            </Press>
          </div>
        </Sec>

        {/* What feeds the memory, and who else may read it. */}
        <Sec title="Connections">
          <div className="m-bento">
            <Press className="m-tile" onPress={go("memory-apps")}>
              <span className="m-tile__top">
                Coming in
                <i aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
                </i>
              </span>
              <span className="m-big">
                <b className="tabular">{FEEDS.length}</b>
                <span>apps</span>
              </span>
              <span className="m-share__logos m-io">
                {FEEDS.slice(0, 4).map((f) => (
                  <span key={f.id} className="b-chip">
                    <AppLogo name={f.logo} size={17} />
                  </span>
                ))}
                <span className="b-chip m-io__more tabular">+{FEEDS.length - 4}</span>
              </span>
              <span className="m-tile__note">{FEED_TOTAL} things remembered</span>
            </Press>

            <Press className="m-tile" onPress={go("memory-sharing")}>
              <span className="m-tile__top">
                Going out
                <i aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
                </i>
              </span>
              <span className="m-big">
                <b className="tabular">{SHARING.apps.length}</b>
                <span>AI apps</span>
              </span>
              <span className="m-share__logos m-io">
                {SHARING.apps.map((app) => (
                  <span key={app} className="b-chip">
                    <AppLogo name={app} size={17} />
                  </span>
                ))}
              </span>
              <span className="m-tile__note">They read {SHARING.scope}</span>
            </Press>
          </div>
        </Sec>
      </div>
    </PhoneFrame>
  );
}
