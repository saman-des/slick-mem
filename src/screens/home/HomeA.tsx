import { Fragment, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { ChevronRight } from "lucide-react";

import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { draft, events, people, today, user } from "./data.ts";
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

/**
 * Home A · Horizon.
 * Blue light pours down from the top and fades into black. The greeting owns
 * the first screen; everything else sits below it on dark glass.
 */
export function HomeA() {
  const [tab, setTab] = useState<TabId>("home");
  const [space, setSpace] = useState<Space>("personal");
  const reply = useDraft();
  const parkview = people[2];

  return (
    <PhoneFrame
      backdrop={
        <>
          <div className="a-sky" />
          <div className="a-field" />
          <div className="sm-grain" />
        </>
      }
      className="sm home-a"
      floating={
        <div className="sm-dock">
          <nav aria-label="Main" className="a-bar">
            {TABS.slice(0, 2).map((t) => (
              <TabButton key={t.id} active={tab === t.id} tab={t} onPress={() => setTab(t.id)} />
            ))}
            <Press isIconOnly aria-label="Ask SlickMemory" className="sm-orb">
              <Glass name="assistant" size={34} tone="mono" />
            </Press>
            {TABS.slice(2).map((t) => (
              <TabButton key={t.id} active={tab === t.id} tab={t} onPress={() => setTab(t.id)} />
            ))}
          </nav>
        </div>
      }
    >
      <div className="flex flex-col px-5 pb-40 pt-1">
        <header className="flex items-center justify-between">
          <SpaceSwitch value={space} onChange={setSpace} />
          <div className="flex gap-2">
            <Press isIconOnly aria-label="Search" className="sm-icon">
              <Glass name="search" size={26} tone="mono" />
            </Press>
            <Press isIconOnly aria-label="Notifications, 2 new" className="sm-icon relative">
              <Glass name="bell" size={26} tone="mono" />
              <i className="sm-dot" />
            </Press>
          </div>
        </header>

        <section className="mt-9">
          <p className="a-date">{today.long}</p>
          <h1 className="a-hello">
            Good morning,
            <br />
            {user.first}
          </h1>
          <p className="a-sum">
            <b>3 people</b> need you today, and <b>2 drafts</b> are waiting for your OK.
          </p>
        </section>

        <label className="a-ask sm-glass mt-7">
          <Glass name="assistant" size={22} />
          <input aria-label="Ask or tell SlickMemory to do anything" placeholder="Ask or tell me to do anything" />
          <Press isIconOnly aria-label="Speak" className="sm-btn sm-btn--primary a-mic">
            <Glass name="mic" size={26} tone="mono" />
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
          <div className="sm-glass a-pool p-1.5">
            {people.map((p, i) => (
              <Fragment key={p.id}>
                {i > 0 ? <div className="sm-rule mx-3.5" /> : null}
                <Press className="sm-row">
                  <Disc icon={p.photo ? undefined : "home"} initials={p.initials} name={p.name} photo={p.photo} tone={p.tone} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="sm-row__name">{p.name}</span>
                      <Tag kind={p.tag} />
                    </span>
                    <span className="sm-row__why mt-1 block">{p.reason}</span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-white/40" />
                </Press>
              </Fragment>
            ))}
          </div>
        </section>

        <section className="mt-9">
          <SectionHead
            action={<span className="sm-more tabular px-1">1 of {draft.count}</span>}
            title="Waiting for your OK"
          />
          <div className="sm-glass p-4">
            <div className="flex items-center gap-3">
              <Disc icon="home" initials={parkview.initials} size={38} tone={parkview.tone} />
              <div className="min-w-0 flex-1">
                <p className="sm-row__name">Reply to {draft.to}</p>
                <p className="text-[12.5px] text-[color:var(--ink-3)]">Draft · {draft.channel}</p>
              </div>
            </div>
            <p className="sm-quote mt-3.5">“{draft.text}”</p>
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
          <div className="sm-glass px-4 py-1.5">
            {events.map((e, i) => (
              <Fragment key={e.time}>
                {i > 0 ? <div className="sm-rule" /> : null}
                <div className="flex items-center gap-3 py-3">
                  <span className="a-time">{e.time}</span>
                  <span className="h-8 w-px bg-white/10" />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium tracking-tight">{e.title}</span>
                    <span className="block text-[13px] text-[color:var(--ink-2)]">{e.note}</span>
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </section>
      </div>
    </PhoneFrame>
  );
}
