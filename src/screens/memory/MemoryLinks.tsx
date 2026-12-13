import { Fragment, useState } from "react";

import { Switch } from "@heroui/react";
import "@fontsource-variable/manrope/index.css";
import { Check, ChevronRight, Lock } from "lucide-react";

import "../home/brief.css";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { AppLogo } from "../setup/logos.tsx";
import { Globe } from "./Globe.tsx";
import "./memory.css";
import "./memory-more.css";
import {
  ACCESS_LOG,
  AREAS,
  FEEDS,
  FEED_TOTAL,
  MORE_APPS,
  OTHER_AIS,
  READERS,
  type AppGroup,
  type Area,
} from "./more.ts";
import { Mark, MemPage, Pick } from "./parts.tsx";

/**
 * What goes out of the memory, and what comes into it:
 *
 *   MemorySharing  the other AIs that may read it, and exactly which parts
 *   MemoryApps     the apps that feed it, and the ones you could add
 */

/* ---- Sharing ---- */

const words = (list: readonly string[]) =>
  list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;

export function MemorySharing() {
  const [asked, setAsked] = useState<string[]>([]);
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(READERS.map((r) => [r.id, true])));
  const [sees, setSees] = useState<Record<string, Area[]>>(() =>
    Object.fromEntries(READERS.map((r) => [r.id, r.sees])),
  );

  const reads = (id: string) => (on[id] ? AREAS.filter((a) => sees[id].includes(a)) : []);
  const through = AREAS.filter((a) => READERS.some((r) => reads(r.id).includes(a)));
  const label = !through.length
    ? "Nothing gets through"
    : through.length === 1
      ? `${through[0]} only`
      : through.length === 2
        ? through.join(" and ")
        : `${through.length} parts`;

  const flip = (id: string, area: Area) =>
    setSees((all) => ({
      ...all,
      [id]: all[id].includes(area) ? all[id].filter((a) => a !== area) : [...all[id], area],
    }));

  return (
    <MemPage back="memory">
      <h1 className="d-title">Sharing</h1>
      <p className="d-sub">Other AIs can use your memory. You choose what gets through.</p>

      {/* The whole memory on the left, a wall, and the one gap in it. Only what fits the gap reaches the other side. */}
      <section aria-label={label} className="sm-glass m-gate" data-open={through.length > 0 || undefined}>
        <Globe size={96} spin={false} />
        <svg aria-hidden="true" className="m-gate__beam" fill="none" height="140" viewBox="0 0 318 140" width="318">
          <defs>
            <linearGradient id="m-beam" x1="100" x2="318" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8cb8ff" stopOpacity="0.1" />
              <stop offset="0.3" stopColor="#a9caff" stopOpacity="0.62" />
              <stop offset="1" stopColor="#2c68ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M98 48L169 60L318 20V120L169 80L98 92Z" fill="url(#m-beam)" />
        </svg>
        <i aria-hidden="true" className="m-gate__wall" />
        <i aria-hidden="true" className="m-gate__wall" />
        <span className="m-gate__label">{label}</span>
        <span className="m-gate__ais">
          {READERS.map((r) => (
            <span key={r.id} className="b-chip" data-off={!reads(r.id).length || undefined}>
              <AppLogo name={r.logo} size={20} />
            </span>
          ))}
        </span>
      </section>

      <section className="d-sec">
        <h2>Can read</h2>
        <div className="m-readers">
          {READERS.map((r) => {
            const got = reads(r.id);
            return (
              <div key={r.id} className="sm-glass m-reader">
                <div className="m-reader__top">
                  <Mark origin={{ logo: r.logo, from: "" }} size={40} />
                  <span className="min-w-0 flex-1">
                    <b>{r.name}</b>
                    <span>{got.length ? `Reads ${words(got)}` : "Reads nothing"}</span>
                  </span>
                  <Switch
                    aria-label={`Let ${r.name} read your memory`}
                    className="m-toggle"
                    isSelected={on[r.id]}
                    onChange={(value) => setOn((all) => ({ ...all, [r.id]: value }))}
                  >
                    <Switch.Content>
                      <Switch.Control>
                        <Switch.Thumb />
                      </Switch.Control>
                    </Switch.Content>
                  </Switch>
                </div>
                <div aria-label={`What ${r.name} can read`} className="m-areas" role="group">
                  {AREAS.map((a) => (
                    <Press
                      key={a}
                      aria-pressed={on[r.id] && sees[r.id].includes(a)}
                      className="m-area"
                      isDisabled={!on[r.id]}
                      onPress={() => flip(r.id, a)}
                    >
                      {a}
                    </Press>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="d-sec">
        <h2>Not connected</h2>
        <div className="sm-glass m-list">
          {OTHER_AIS.map((ai, i) => (
            <Fragment key={ai.id}>
              {i > 0 ? <div className="sm-rule" /> : null}
              <div className="m-row">
                <Mark origin={{ logo: ai.logo, from: "" }} size={36} />
                <span className="min-w-0 flex-1">
                  <b>{ai.name}</b>
                  <span>{asked.includes(ai.id) ? "Sign in to finish" : "Reads nothing"}</span>
                </span>
                <Press
                  className="m-undo"
                  onPress={() =>
                    setAsked((was) => (was.includes(ai.id) ? was.filter((id) => id !== ai.id) : [...was, ai.id]))
                  }
                >
                  {asked.includes(ai.id) ? "Cancel" : "Add"}
                </Press>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="d-sec">
        <h2>Who read what</h2>
        <ol className="m-line">
          {ACCESS_LOG.map((l) => (
            <li key={l.text} data-blocked={l.blocked || undefined}>
              <span className="m-line__when">{l.when}</span>
              <i aria-hidden="true" />
              <span className="m-line__what">{l.text}</span>
              {l.blocked ? (
                <Lock aria-hidden="true" className="size-4 text-(--green)" />
              ) : (
                <AppLogo name={l.logo} size={16} />
              )}
            </li>
          ))}
        </ol>
      </section>

      <Press
        className="sm-btn sm-btn--dark m-forget m-alloff"
        isDisabled={!through.length}
        onPress={() => setOn(Object.fromEntries(READERS.map((r) => [r.id, false])))}
      >
        {through.length ? "Turn off all sharing" : "All sharing is off"}
      </Press>
    </MemPage>
  );
}

/* ---- Connected apps ---- */

const GROUPS: AppGroup[] = ["Mail", "Chat", "Work", "Life"];

export function MemoryApps() {
  const [group, setGroup] = useState<"All" | AppGroup>("All");
  const [added, setAdded] = useState<string[]>([]);
  /** Google Drive has stopped syncing until it is signed in again. */
  const [fixed, setFixed] = useState(false);

  const shown = MORE_APPS.filter((a) => group === "All" || a.group === group);
  const flip = (id: string) => setAdded((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <MemPage back="memory">
      <h1 className="d-title">Connected apps</h1>
      <p className="d-sub">
        {FEED_TOTAL} things remembered, from {FEEDS.length} apps.
      </p>

      {/* The whole memory as one bar, cut by where each part of it came from. */}
      <section className="sm-glass m-feed">
        <div aria-hidden="true" className="m-feed__bar">
          {FEEDS.map((f) => (
            <span key={f.id} data-stale={(f.stale && !fixed) || undefined} style={{ flexGrow: f.things }}>
              <AppLogo name={f.logo} size={16} />
            </span>
          ))}
        </div>
        {FEEDS.map((f) => {
          const stale = f.stale && !fixed;
          return (
            <Fragment key={f.id}>
              <div className="sm-rule" />
              <div className="m-row" data-soon={stale || undefined}>
                <Mark origin={{ logo: f.logo, from: "" }} size={36} />
                <span className="min-w-0 flex-1">
                  <b>{f.name}</b>
                  <span>
                    {stale
                      ? "Stopped Wednesday. Sign in again."
                      : `${f.things} things${f.stale ? ", catching up" : ""}`}
                  </span>
                </span>
                {stale ? (
                  <Press className="m-undo m-undo--amber" onPress={() => setFixed(true)}>
                    Reconnect
                  </Press>
                ) : (
                  <i aria-label="Syncing" className="m-live" role="img" />
                )}
              </div>
            </Fragment>
          );
        })}
      </section>

      <section className="d-sec">
        <h2>Add more</h2>
        <Pick
          label="Kind of app"
          options={[{ id: "All" as const, label: "All" }, ...GROUPS.map((g) => ({ id: g, label: g }))]}
          value={group}
          onChange={setGroup}
        />
        <div className="m-apps">
          {shown.map((a) => {
            const isAdded = added.includes(a.id);
            return (
              <Press key={a.id} aria-pressed={isAdded} className="m-app" isDisabled={a.pro} onPress={() => flip(a.id)}>
                <AppLogo name={a.logo} size={28} />
                <b>{a.name}</b>
                <span className="m-app__tag" data-state={a.pro ? "pro" : isAdded ? "added" : "add"}>
                  {a.pro ? (
                    <>
                      <Lock aria-hidden="true" className="m-ic" style={{ ["--s" as string]: "11px" }} />
                      Pro
                    </>
                  ) : isAdded ? (
                    <>
                      <Check
                        aria-hidden="true"
                        className="m-ic"
                        strokeWidth={3}
                        style={{ ["--s" as string]: "12px" }}
                      />
                      Added
                    </>
                  ) : (
                    "Add"
                  )}
                </span>
              </Press>
            );
          })}
        </div>
      </section>

      <Press className="m-go m-go--gap">
        <span className="b-chip" style={{ width: 40, height: 40 }}>
          <Glass name="connect" size={22} />
        </span>
        <span className="min-w-0 flex-1">
          <b>Add your own</b>
          <span>For an app that isn&apos;t in the list</span>
        </span>
        <ChevronRight aria-hidden="true" className="m-ic opacity-60" />
      </Press>

      <p className="m-fine">Slick only reads these apps. It never sends or changes anything in them without asking.</p>
    </MemPage>
  );
}
