import { useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { ChevronRight, Plus } from "lucide-react";

import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { draft, others, people, stats, suggestions } from "./data.ts";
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

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

/**
 * Home B · Halo.
 * One soft sun of blue light. The assistant sits at its centre and is the
 * first thing you can act on; people orbit above it.
 */
export function HomeB() {
  const [tab, setTab] = useState<TabId>("home");
  const [space, setSpace] = useState<Space>("personal");
  const [ask, setAsk] = useState<string | null>(null);
  const reply = useDraft();
  const parkview = people[2];

  return (
    <PhoneFrame
      backdrop={
        <>
          <div className="b-sun" />
          <div className="b-stars" />
          <div className="sm-grain" />
        </>
      }
      className="sm home-b"
      floating={
        <div className="sm-dock">
          <nav aria-label="Main" className="b-bar">
            {TABS.slice(0, 2).map((t) => (
              <TabButton key={t.id} active={tab === t.id} tab={t} onPress={() => setTab(t.id)} />
            ))}
            <Press isIconOnly aria-label="Ask SlickMemory" className="sm-orb">
              <Glass name="assistant" size={32} tone="mono" />
            </Press>
            {TABS.slice(2).map((t) => (
              <TabButton key={t.id} active={tab === t.id} tab={t} onPress={() => setTab(t.id)} />
            ))}
          </nav>
        </div>
      }
    >
      <div className="flex flex-col px-5 pb-40 pt-1">
        <header className="flex h-11 items-center justify-between">
          <div className="b-brand">
            <span className="b-mark">
              <Glass name="assistant" size={20} tone="ink" />
            </span>
            SlickMemory
          </div>
          <SpaceSwitch value={space} onChange={setSpace} />
        </header>

        <div aria-label="People" className="b-strip mt-6" role="group">
          {people.map((p) => (
            <Press key={p.id} aria-label={`${p.name}: ${p.reason}`} className="b-who">
              <span className="b-ring">
                <span>
                  <Disc icon={p.photo ? undefined : "home"} initials={p.initials} name={p.name} photo={p.photo} size={46} tone={p.tone} />
                </span>
              </span>
              {p.name.split(" ")[0]}
            </Press>
          ))}
          {others.map((p) => (
            <Press key={p.id} aria-label={p.name} className="b-who">
              <span className="b-ring b-ring--quiet">
                <span>
                  <Disc initials={p.initials} name={p.name} photo={p.photo} size={46} tone={p.tone} />
                </span>
              </span>
              {p.name}
            </Press>
          ))}
          <Press aria-label="Add someone" className="b-who">
            <span className="b-ring b-ring--quiet">
              <span>
                <Plus className="size-5" />
              </span>
            </span>
            Add
          </Press>
        </div>

        <section className="b-hero sm-glass mt-5">
          <span className="b-pill">
            <i />
            Your assistant
          </span>
          <h1 className="b-title">What should I handle for you?</h1>
          <p className="b-sub">
            {ask ? `Working on “${ask}”. I'll show you a draft to approve.` : "Say it in your own words. I draft it, you approve it."}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {suggestions.map((s) => (
              <Press key={s} className="b-sugg" onPress={() => setAsk(s)}>
                {s}
              </Press>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-center gap-2.5">
            <Press className="sm-btn sm-btn--white">
              <Glass name="assistant" size={22} tone="ink" />
              Ask SlickMemory
            </Press>
            <Press isIconOnly aria-label="Speak" className="sm-icon">
              <Glass name="mic" size={26} />
            </Press>
          </div>
        </section>

        <section aria-label="Today at a glance" className="sm-glass mt-3 p-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[color:var(--ink-2)]">
                <Glass name="people" size={22} />
                Today at a glance
              </p>
              <p className="mt-3 flex items-end gap-2.5">
                <span className="b-big">{stats.needYou}</span>
                <span className="pb-1 text-[14px] leading-tight text-[color:var(--ink-2)]">
                  people
                  <br />
                  need you
                </span>
              </p>
            </div>
            <div aria-hidden="true" className="b-week">
              {stats.week.map((n, i) => (
                <span key={i} data-today={i === stats.todayIndex ? "true" : undefined}>
                  <i style={{ height: 6 + n * 7 }} />
                  {DAYS[i]}
                </span>
              ))}
            </div>
          </div>
          <div className="sm-rule my-4" />
          <div className="grid grid-cols-3 gap-2">
            <div className="b-stat">
              <b>{draft.count} drafts</b>
              <span>Need your OK</span>
            </div>
            <div className="b-stat">
              <b>{stats.moneyFound}</b>
              <span>Money found</span>
            </div>
            <div className="b-stat">
              <b>12:30</b>
              <span>Lunch, Jordan</span>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <SectionHead action={<Press className="sm-link">See all</Press>} title="Needs you today" />
          <div className="flex flex-col gap-2">
            {people.map((p) => (
              <Press key={p.id} className="sm-row sm-glass" style={{ borderRadius: "var(--r-card)" }}>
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
            ))}
          </div>
        </section>

        <section className="mt-8">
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
      </div>
    </PhoneFrame>
  );
}
