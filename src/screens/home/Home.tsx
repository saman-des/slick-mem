import { Fragment, useEffect, useRef, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Check, ChevronRight } from "lucide-react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { AppLogo } from "../setup/logos.tsx";
import "./brief.css";
import { user } from "./data.ts";
import { Dock } from "./Dock.tsx";
import "./home.css";
import { Glass } from "./icons.tsx";
import { Disc, Press, SectionHead } from "./parts.tsx";
import {
  DECISIONS,
  type Decision,
  HANDLED,
  LATER,
  REMINDERS,
  WEEK,
  progress,
  settle,
} from "./today.ts";

/**
 * Home: what needs you today.
 *
 * Slick speaks first. The three numbers say how the day stands, then each
 * thing that needs a decision comes up as one card with one question. Decide,
 * and the next card comes up. When nothing is left, the same screen turns
 * into "All clear" and shows what is coming and how the week went.
 *
 * Opens: Why this? (home-why), Edit reply (home-edit), Pay (home-pay),
 * Your week (home-week). Sample content only.
 */

/** The small round mark on a card: the app's real logo, or an icon when there is no single app. */
export function Origin({ card }: { card: Decision }) {
  return (
    <span className="b-chip">
      {card.logo ? (
        <AppLogo name={card.logo} size={18} />
      ) : (
        <Glass name={card.icon ?? "plan"} size={18} />
      )}
    </span>
  );
}

type CheckIn = "open" | "answered" | "hidden";

export function Home({ start }: { start?: number }) {
  const nav = useBoardNav();
  /** How many decisions have been made, and how many of those were a yes. */
  // Coming back from one of its own screens, Home picks up where it was.
  // Opened any other way (the screen list, the arrows), the day starts over.
  const [made, setMade] = useState(() => start ?? (nav.live && progress.carry ? progress.made : 0));
  const [yeses, setYeses] = useState(() => start ?? (nav.live && progress.carry ? progress.yeses : 0));
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    if (!progress.carry) {
      progress.made = start ?? 0;
      progress.yeses = start ?? 0;
    }
    progress.carry = false;
  }, [start]);
  const [checkIn, setCheckIn] = useState<CheckIn>(start ? "hidden" : "open");

  const left = DECISIONS.length - made;
  const card = DECISIONS[made];

  const decide = (yes: boolean) => {
    settle(yes);
    setMade((n) => n + 1);
    if (yes) setYeses((n) => n + 1);
  };
  /** Paying is never one tap: it opens the Face ID sheet. */
  const sayYes = () =>
    card?.id === "pay" && nav.live ? nav.go("home-pay") : decide(true);

  /* A decision from the past, checked on later. The answers build the track record in Vibe. */
  const checkInCard =
    checkIn === "open" ? (
      <section className="sm-glass b-check mt-3">
        <p className="b-check__when">3 months ago you took the Austin job.</p>
        <h2 className="b-check__ask">Glad you did?</h2>
        <div className="b-check__opts">
          {["Glad", "Not sure", "Regret"].map((feel) => (
            <Press
              key={feel}
              className="sm-btn sm-btn--dark"
              onPress={() => setCheckIn("answered")}
            >
              {feel}
            </Press>
          ))}
        </div>
      </section>
    ) : checkIn === "answered" ? (
      <div className="sm-glass b-noted mt-3" role="status">
        <span aria-hidden="true" className="b-noted__tick">
          <Check className="size-4" strokeWidth={3} />
        </span>
        <span className="min-w-0 flex-1">
          Noted. It&apos;s in your track record.
        </span>
        <Press className="sm-link" onPress={nav.has("vibe") ? () => nav.go("vibe") : undefined}>
          See in Vibe
        </Press>
      </div>
    ) : null;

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
      floating={<Dock active="home" />}
    >
      <div className="flex flex-col px-5 pb-40 pt-1">
        <header className="flex items-center justify-between">
          <Press aria-label="Profile and apps" className="b-me">
            <Disc
              initials={user.initials}
              name={user.first}
              photo={user.photo}
              size={40}
              tone={["#9CCBFF", "#1B50E2"]}
            />
          </Press>
          <Press isIconOnly aria-label="Notifications" className="sm-icon">
            <Glass name="bell" size={26} tone="mono" />
          </Press>
        </header>

        <section className="mt-7">
          <h1 className="a-hello">
            {left > 0 ? `Morning, ${user.first}.` : "All clear."}
          </h1>
          <p className="a-sum">
            {left === DECISIONS.length ? (
              <>
                <b>3 things</b> need your OK. I handled <b>{HANDLED} more</b>{" "}
                overnight.
              </>
            ) : left > 0 ? (
              <>
                <b>
                  {left} {left === 1 ? "thing" : "things"} left.
                </b>{" "}
                About a minute.
              </>
            ) : (
              <>
                Nothing needs you. I handled <b>{HANDLED + yeses} things</b> for
                you today.
              </>
            )}
          </p>
        </section>

        {left > 0 ? (
          <>
            {/* How the day stands: what is waiting leads, then what is coming and what is done. */}
            <div className="b-score mt-6">
              <div className="b-stat b-stat--lead">
                <b className="tabular">{left}</b>
                <span>to approve</span>
              </div>
              <div className="b-stat">
                <b className="tabular">{REMINDERS.length}</b>
                <span>reminders</span>
              </div>
              <div className="b-stat">
                <b className="tabular">{HANDLED + yeses}</b>
                <span>done for you</span>
              </div>
            </div>

            {/* One decision at a time. The edges behind it show how many are still waiting. */}
            <section className="mt-6">
              <div className="b-stack" data-behind={Math.min(left - 1, 2)}>
                <article key={card.id} className="sm-glass b-card">
                  <p className="b-where">
                    <Origin card={card} />
                    <span className="min-w-0 flex-1 truncate">
                      {card.where}
                    </span>
                    <span className="tabular">
                      {made + 1} of {DECISIONS.length}
                    </span>
                  </p>
                  <h2 className="b-ask">{card.ask}</h2>
                  <p className={card.quote ? "sm-quote b-detail" : "b-detail"}>
                    {card.quote ? `“${card.detail}”` : card.detail}
                  </p>
                  <Press
                    className="b-whylink"
                    onPress={() => nav.go("home-why")}
                  >
                    Why this?
                    <ChevronRight
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={2.5}
                    />
                  </Press>
                  <div className="b-actions">
                    <Press
                      className="sm-btn sm-btn--dark"
                      onPress={() => decide(false)}
                    >
                      {card.no}
                    </Press>
                    {card.mid ? (
                      <Press
                        className="sm-btn sm-btn--dark"
                        onPress={card.id === "reply" ? () => nav.go("home-edit") : undefined}
                      >
                        {card.mid}
                      </Press>
                    ) : null}
                    <Press
                      className="sm-btn sm-btn--primary b-yes"
                      onPress={sayYes}
                    >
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
            </section>
          </>
        ) : null}

        {left > 0 ? checkInCard : null}

        <section className="mt-8">
          <SectionHead title={left > 0 ? "Reminders" : "Coming up"} />
          <div className="sm-glass px-4 py-1.5">
            {(left > 0 ? REMINDERS : LATER).map((e, i) => (
              <Fragment key={e.title}>
                {i > 0 ? <div className="sm-rule" /> : null}
                <div className="flex items-center gap-3 py-3">
                  <span className="a-time">{e.time}</span>
                  <span className="h-8 w-px bg-white/10" />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium tracking-tight">
                      {e.title}
                    </span>
                    <span className="block text-[13px] text-[color:var(--ink-2)]">
                      {e.note}
                    </span>
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </section>

        {/* Once the day is clear there is room to show what the week added up to. */}
        {left === 0 ? (
          <Press className="b-week mt-3" onPress={() => nav.go("home-week")}>
            <span className="min-w-0 flex-1 text-left">
              <b>Your week with Slick</b>
              <span>{WEEK.short}</span>
            </span>
            <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
          </Press>
        ) : null}

        {/* On a clear day the check-in waits at the end: a question, not a task. */}
        {left === 0 ? checkInCard : null}
      </div>
    </PhoneFrame>
  );
}

/** The same screen once every decision is made. On the board it sits beside Home as its own state. */
export function HomeClear() {
  return <Home start={DECISIONS.length} />;
}
