import { useState } from "react";

import { Input, TextField } from "@heroui/react";

import "@fontsource-variable/manrope/index.css";

import { useBoardNav } from "../../board/nav.tsx";
import "../home/brief.css";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import "./memory.css";
import "./memory-more.css";
import { TALKS, TALK_FINDS, TALK_START, TALK_TOTAL, type Talk } from "./more.ts";
import { MemPage } from "./parts.tsx";

/**
 * Chats: every talk with Slick.
 *
 * It is one long conversation, so the page is one thread running down from
 * today. Each talk hangs off it: what you said, what Slick answered, and what
 * came of it. Because it is all one conversation, one search finds anything.
 *
 * Sample content only.
 */

/** The words of a talk with the searched part lit. */
function Found({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  );
}

const has = (t: Talk, query: string) =>
  [t.you, t.slick, ...t.notes].some((text) => text.toLowerCase().includes(query.toLowerCase()));

export function MemoryChats() {
  const nav = useBoardNav();
  const [typed, setTyped] = useState("");
  const query = typed.trim();

  const days = TALKS.map((d) => ({ ...d, talks: d.talks.filter((t) => !query || has(t, query)) })).filter(
    (d) => d.talks.length,
  );
  const found = days.reduce((sum, d) => sum + d.talks.length, 0);
  const shown = TALKS.reduce((sum, d) => sum + d.talks.length, 0);

  return (
    <MemPage back="memory">
      <h1 className="d-title">Chats</h1>
      <p className="d-sub">Every talk with Slick since March. It is one long conversation, so one search finds it all.</p>

      <TextField aria-label="Search your chats" className="m-search" value={typed} onChange={setTyped}>
        <Glass name="search" size={22} />
        <Input className="m-search__input" placeholder={`Search ${TALK_TOTAL} talks`} />
        {query ? <span className="m-search__count tabular">{found} found</span> : null}
      </TextField>
      <div aria-label="Try a search" className="m-pick m-finds" role="group">
        {TALK_FINDS.map((word) => {
          const on = query.toLowerCase() === word.toLowerCase();
          return (
            <Press key={word} aria-pressed={on} className="m-pick__opt" onPress={() => setTyped(on ? "" : word)}>
              {word}
            </Press>
          );
        })}
      </div>

      {days.length ? (
        <div className="m-thread">
          {days.map((d) => (
            <section key={d.day} aria-label={d.day} className="m-thread__day" data-now={d.day === "Today" || undefined}>
              <h2>{d.day}</h2>
              {d.talks.map((t) => (
                <article key={t.id} className="m-talk">
                  <p className="m-talk__you">
                    <Found query={query} text={t.you} />
                  </p>
                  <span aria-hidden="true" className="m-talk__orb">
                    <Glass name="assistant" size={12} tone="mono" />
                  </span>
                  <p className="m-talk__slick">
                    <Found query={query} text={t.slick} />
                  </p>
                  <p className="m-talk__meta">
                    <span>{[t.when, ...t.notes].join(" · ")}</span>
                    {t.to && nav.has(t.to) ? (
                      <Press className="m-link" onPress={() => nav.go(t.to!)}>
                        See the answer
                      </Press>
                    ) : null}
                  </p>
                </article>
              ))}
            </section>
          ))}
          {query ? null : (
            <p className="m-thread__start">
              {TALK_TOTAL - shown} earlier talks, back to {TALK_START}
            </p>
          )}
        </div>
      ) : (
        <p className="m-none">Nothing about “{query}” in your chats.</p>
      )}
    </MemPage>
  );
}
