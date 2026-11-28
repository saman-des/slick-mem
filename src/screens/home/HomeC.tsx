import type { CSSProperties } from "react";

import { useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { ArrowUpRight } from "lucide-react";

import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { draft, events, people, stats, today, user } from "./data.ts";
import "./home.css";
import { Glass } from "./icons.tsx";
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

/** What Money Radar found, as a share of the largest item. */
const FOUND = [100, 48, 17];

/**
 * Home C · Prism.
 * Light is held inside the glass. One large lit pane states the headline;
 * smaller panes sit beneath it as a bento.
 */
export function HomeC() {
  const [tab, setTab] = useState<TabId>("home");
  const [space, setSpace] = useState<Space>("personal");
  const [selected, setSelected] = useState(people[0].id);
  const reply = useDraft();
  const person = people.find((p) => p.id === selected) ?? people[0];

  return (
    <PhoneFrame
      backdrop={
        <>
          <div className="c-air" />
          <div className="sm-grain" />
        </>
      }
      className="sm home-c"
      floating={
        <div className="sm-dock">
          <div className="c-dock">
            <nav aria-label="Main" className="c-bar">
              {TABS.map((t) => (
                <TabButton key={t.id} active={tab === t.id} tab={t} onPress={() => setTab(t.id)} />
              ))}
            </nav>
            <Press isIconOnly aria-label="Ask or speak to SlickMemory" className="sm-orb">
              <Glass name="mic" size={32} tone="mono" />
            </Press>
          </div>
        </div>
      }
    >
      <div className="flex flex-col px-5 pb-40 pt-1">
        <header className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <Press isIconOnly aria-label="Your profile" className="c-me">
              <Disc initials={user.initials} name={user.first} photo={user.photo} tone={["#9CCBFF", "#1B50E2"]} />
            </Press>
            <p className="c-hello min-w-0">
              <span>Good morning</span>
              <b>{user.first}</b>
            </p>
          </div>
          <SpaceSwitch value={space} onChange={setSpace} />
        </header>

        <section className="c-hero mt-5">
          <svg aria-hidden="true" className="c-arc" fill="none" viewBox="0 0 300 300">
            <circle cx="150" cy="150" r="128" stroke="rgb(255 255 255 / 0.16)" strokeWidth="1" />
            <circle cx="150" cy="150" r="108" stroke="rgb(255 255 255 / 0.3)" strokeDasharray="1 7" strokeWidth="3" />
            <path d="M 41.2 99.3 A 120 120 0 0 1 150 30" stroke="#fff" strokeLinecap="round" strokeWidth="2.5" />
            <circle cx="41.2" cy="99.3" fill="#fff" r="6" />
            <circle cx="41.2" cy="99.3" r="11" stroke="rgb(255 255 255 / 0.4)" strokeWidth="1" />
          </svg>

          <p className="c-kicker">{today.short}</p>
          <h1 className="c-head">
            {stats.needYou} people
            <br />
            need you
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <div className="c-stack">
              {people.map((p) => (
                <Disc key={p.id} icon={p.photo ? undefined : "home"} initials={p.initials} name={p.name} photo={p.photo} size={34} tone={p.tone} />
              ))}
            </div>
            <p className="text-[12.5px] leading-snug text-white/85">
              Jordan, Maya
              <br />
              and Parkview
            </p>
          </div>
          <Press className="sm-btn sm-btn--white mt-5">Review now</Press>
          <Press className="c-strip mt-4">
            <span className="flex items-center gap-2">
              <Glass name="approvals" size={22} />
              {draft.count} drafts wait for your OK
            </span>
            <span className="c-go">
              <ArrowUpRight className="size-4" strokeWidth={2.5} />
            </span>
          </Press>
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

          <section aria-label="Today" className="c-tile sm-glass">
            <div className="flex items-center justify-between">
              <span className="c-ico">
                <Glass name="plan" size={22} />
              </span>
              <span className="c-cap">Today</span>
            </div>
            <p className="c-num mt-4">{events.length}</p>
            <p className="c-cap mt-1.5">events ahead</p>
            <div className="mt-3 flex flex-col gap-1.5">
              {events.map((e) => (
                <p key={e.time} className="c-ev">
                  <b>{e.time}</b>
                  <span>{e.title}</span>
                </p>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-8">
          <SectionHead action={<Press className="sm-link">See all</Press>} title="Needs you today" />
          <div className="c-scroll">
            {people.map((p) => (
              <Press
                key={p.id}
                aria-pressed={p.id === selected}
                className="c-cap-card"
                onPress={() => setSelected(p.id)}
              >
                <Disc icon={p.photo ? undefined : "home"} initials={p.initials} name={p.name} photo={p.photo} size={48} tone={p.tone} />
                <span className="text-center">{p.name}</span>
                <Tag kind={p.tag} />
              </Press>
            ))}
            <Press className="c-cap-card">
              <span className="c-ico" style={{ width: 48, height: 48 }}>
                <Glass name="team" size={28} />
              </span>
              <span className="text-center">Everyone</span>
              <span className="c-cap tabular">{stats.memoryPeople}</span>
            </Press>
          </div>
          <div className="sm-glass mt-1 flex items-center gap-3 py-2.5 pl-4 pr-2.5" style={{ borderRadius: "var(--r-card)" }}>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-medium">{person.reason}</p>
              <p className="c-cap mt-0.5">From {person.source}</p>
            </div>
            <Press className="sm-btn sm-btn--primary" style={{ height: 44, padding: "0 18px" }}>
              Open
            </Press>
          </div>
        </section>

        <section className="mt-8">
          <SectionHead
            action={<span className="sm-more tabular px-1">{reply.sent ? 2 : 1} of {draft.count}</span>}
            title="Waiting for your OK"
          />
          <div className="sm-glass p-4">
            <div
              aria-hidden="true"
              className="c-progress"
              style={{ "--fill": reply.sent ? "100%" : "50%" } as CSSProperties}
            />
            <p className="sm-row__name mt-4">Reply to {draft.to}</p>
            <p className="sm-quote mt-1.5">“{draft.text}”</p>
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
      </div>
    </PhoneFrame>
  );
}
