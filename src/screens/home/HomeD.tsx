import type { CSSProperties } from "react";

import { useEffect, useRef, useState } from "react";

import "@fontsource-variable/manrope/index.css";

import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { draft, events, people, stats, user } from "./data.ts";
import "./home.css";
import { Glass, type GlassName } from "./icons.tsx";
import {
  Disc,
  Press,
  SectionHead,
  SentRow,
  type Space,
  SpaceSwitch,
  TABS,
  TabButton,
  type TabId,
  Tag,
  useDraft,
} from "./parts.tsx";

const QUICK: { label: string; icon: GlassName }[] = [
  { label: "Plan", icon: "plan" },
  { label: "Money", icon: "money" },
  { label: "Remind", icon: "bell" },
  { label: "Add", icon: "add" },
];

/** What Money Radar found, as a share of the largest item. */
const FOUND = [100, 48, 17];

/**
 * Home D · Dawn.
 * The sky is darkest overhead and brightest at the horizon, where the people
 * who need you rise like suns. Everything you act on sits below, on the dark
 * ground: ask, quick actions, one card per person, the draft to approve.
 */
export function HomeD() {
  const [tab, setTab] = useState<TabId>("home");
  const [space, setSpace] = useState<Space>("personal");
  const [selected, setSelected] = useState(people[0].id);
  const reply = useDraft();
  const carousel = useRef<HTMLDivElement>(null);
  const cards = useRef<Record<string, HTMLElement | null>>({});
  const parkview = people[2];

  // Swiping the cards moves the selection, so the suns above stay in step.
  useEffect(() => {
    const root = carousel.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSelected((entry.target as HTMLElement).dataset.id ?? people[0].id);
        }
      },
      { root, threshold: 0.7 },
    );
    Object.values(cards.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const focusPerson = (id: string) => {
    setSelected(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cards.current[id]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", inline: "center", block: "nearest" });
  };

  return (
    <PhoneFrame
      backdrop={
        <>
          <div className="d-sky" />
          <div className="d-stars" />
          <div className="sm-grain" />
        </>
      }
      className="sm home-d"
      floating={
        <div className="sm-dock">
          <nav aria-label="Main" className="d-bar">
            {TABS.slice(0, 2).map((t) => (
              <TabButton key={t.id} active={tab === t.id} tab={t} onPress={() => setTab(t.id)} />
            ))}
            <span className="d-socket">
              <Press isIconOnly aria-label="Ask SlickMemory" className="sm-orb">
                <Glass name="assistant" size={32} tone="mono" />
              </Press>
            </span>
            {TABS.slice(2).map((t) => (
              <TabButton key={t.id} active={tab === t.id} tab={t} onPress={() => setTab(t.id)} />
            ))}
          </nav>
        </div>
      }
    >
      <div className="d-page">
        <header className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Press isIconOnly aria-label="Your profile" className="c-me">
              <Disc initials={user.initials} name={user.first} photo={user.photo} tone={["#9CCBFF", "#1B50E2"]} />
            </Press>
            <p className="c-hello min-w-0">
              <span>Good morning</span>
              <b>{user.first}</b>
            </p>
          </div>
          <div className="flex gap-2">
            <Press isIconOnly aria-label="Search" className="sm-icon">
              <Glass name="search" size={24} tone="mono" />
            </Press>
            <Press isIconOnly aria-label="Notifications, 2 new" className="sm-icon relative">
              <Glass name="bell" size={24} tone="mono" />
              <i className="sm-dot" />
            </Press>
          </div>
        </header>

        <div className="mt-6 flex justify-center">
          <SpaceSwitch value={space} onChange={setSpace} />
        </div>

        <h1 className="d-title">
          {stats.needYou} people
          <br />
          need you today
        </h1>
        <p className="d-sub">
          <b>{draft.count} drafts</b> are waiting for your OK
        </p>

        <div className="d-rise">
          <span aria-hidden="true" className="d-planet" />
          <span aria-hidden="true" className="d-ground" />
          <div aria-label="People who need you" className="d-suns" role="group">
            {people.map((p) => (
              <Press
                key={p.id}
                aria-label={`${p.name}: ${p.reason}`}
                aria-pressed={p.id === selected}
                className="d-sun"
               
                onPress={() => focusPerson(p.id)}
              >
                <span className="d-sun__ring">
                  <Disc
                    icon={p.photo ? undefined : "home"}
                    initials={p.initials}
                    name={p.name}
                    photo={p.photo}
                    size={56}
                    tone={p.tone}
                  />
                </span>
                <span className="d-sun__name">{p.name.split(" ")[0]}</span>
              </Press>
            ))}
          </div>
        </div>

        <label className="a-ask sm-glass mt-7">
          <Glass name="assistant" size={22} />
          <input aria-label="Ask or tell SlickMemory to do anything" placeholder="Ask or tell me to do anything" />
          <Press isIconOnly aria-label="Speak" className="sm-btn sm-btn--primary a-mic">
            <Glass name="mic" size={24} tone="mono" />
          </Press>
        </label>

        <div className="mt-3 grid grid-cols-4 gap-2.5">
          {QUICK.map(({ label, icon }) => (
            <Press key={label} className="a-tile">
              <span className="a-chip">
                <Glass name={icon} size={22} />
              </span>
              {label}
            </Press>
          ))}
        </div>

        <section className="mt-9">
          <SectionHead action={<Press className="sm-link">See all</Press>} title="Needs you today" />
          <div ref={carousel} className="d-carousel" role="list">
            {people.map((p) => {
              const on = p.id === selected;
              return (
                <article
                  key={p.id}
                  ref={(el) => {
                    cards.current[p.id] = el;
                  }}
                  className="d-card sm-glass"
                  data-id={p.id}
                  data-on={on ? "true" : undefined}
                  role="listitem"
                >
                  <div className="flex items-center gap-3">
                    <Disc
                      icon={p.photo ? undefined : "home"}
                      initials={p.initials}
                      name={p.name}
                      photo={p.photo}
                      size={48}
                      tone={p.tone}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="sm-row__name truncate">{p.name}</p>
                      <p className="text-[12.5px] text-[color:var(--ink-3)]">From {p.source}</p>
                    </div>
                    <Tag kind={p.tag} />
                  </div>
                  <p className="d-why">{p.reason}</p>
                  <div className="mt-4 flex gap-2">
                    <Press className={`sm-btn flex-1 ${on ? "sm-btn--primary" : "sm-btn--dark"}`} style={{ height: 46 }}>
                      {p.action}
                    </Press>
                    <Press isIconOnly aria-label="Remind me later" className="sm-icon" style={{ width: 46, minWidth: 46, height: 46 }}>
                      <Glass name="bell" size={22} />
                    </Press>
                  </div>
                </article>
              );
            })}
          </div>
          <div aria-hidden="true" className="d-dots">
            {people.map((p) => (
              <i key={p.id} data-on={p.id === selected ? "true" : undefined} />
            ))}
          </div>
        </section>

        <section className="mt-8">
          <SectionHead
            action={<span className="sm-more tabular px-1">{reply.sent ? 2 : 1} of {draft.count}</span>}
            title="Waiting for your OK"
          />
          <div className="sm-glass p-4">
            <div className="flex items-center gap-3">
              <Disc icon="home" initials={parkview.initials} size={40} tone={parkview.tone} />
              <div className="min-w-0 flex-1">
                <p className="sm-row__name">Reply to {draft.to}</p>
                <p className="text-[12.5px] text-[color:var(--ink-3)]">Draft · {draft.channel}</p>
              </div>
            </div>
            <p className="d-well sm-quote">“{draft.text}”</p>
            <div className="mt-4">
              {reply.sent ? (
                <SentRow onUndo={reply.undo} />
              ) : (
                <div className="flex gap-2.5">
                  <Press className="sm-btn sm-btn--primary flex-1" onPress={reply.approve}>
                    Approve and send
                  </Press>
                  <Press className="sm-btn sm-btn--dark">Edit</Press>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mt-9">
          <SectionHead title="Today" />
          <ol className="d-line sm-glass">
            {events.map((e, i) => (
              <li key={e.time} className="d-ev" data-next={i === 0 ? "true" : undefined}>
                <span aria-hidden="true" className="d-node" />
                <span className="a-time">{e.time}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold tracking-tight">{e.title}</span>
                  <span className="block truncate text-[13px] text-[color:var(--ink-2)]">{e.note}</span>
                </span>
                {i === 0 ? <span className="d-soon tabular">in 2 h 49 m</span> : null}
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <section aria-label="Money Radar" className="c-tile sm-glass">
            <div className="flex items-center justify-between">
              <span className="c-ico">
                <Glass name="money" size={22} />
              </span>
              <span className="c-cap">Money Radar</span>
            </div>
            <p className="c-num mt-4">{stats.moneyFound}</p>
            <p className="c-cap mt-1.5">found in 3 places</p>
            <div aria-hidden="true" className="c-vials mt-3">
              {FOUND.map((fill) => (
                <i key={fill} style={{ "--fill": `${fill}%` } as CSSProperties} />
              ))}
            </div>
          </section>

          <section aria-label="Memory" className="c-tile sm-glass">
            <div className="flex items-center justify-between">
              <span className="c-ico">
                <Glass name="memory" size={22} />
              </span>
              <span className="c-cap">Memory</span>
            </div>
            <p className="c-num mt-4">{stats.memoryPeople}</p>
            <p className="c-cap mt-1.5">people remembered</p>
            <div className="d-apps mt-3">
              <span aria-hidden="true">
                {Array.from({ length: stats.apps }, (_, i) => (
                  <i key={i} />
                ))}
              </span>
              {stats.apps} apps live
            </div>
          </section>
        </div>
      </div>
    </PhoneFrame>
  );
}
