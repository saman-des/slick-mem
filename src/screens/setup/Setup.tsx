import type { CSSProperties, ReactNode } from "react";

import { useEffect, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Check } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import { siGmail, siGooglecalendar, siGoogledrive, siWhatsapp } from "simple-icons";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { Planet, Silk, SilkStill } from "../auth/art.tsx";
import "../auth/auth.css";
import { BackButton, LogoMark } from "../auth/parts.tsx";
import { others, people } from "../home/data.ts";
import "../home/home.css";
import { Glass, type GlassName } from "../home/icons.tsx";
import { Disc, Press } from "../home/parts.tsx";
import "./setup.css";

/**
 * First-time setup: the five screens between "account created" and Home.
 *
 *   1. SetupSpace     Personal, Work or both
 *   2. SetupPromise   the rules the assistant works by
 *   3. SetupApps      connect the first few apps
 *   4. SetupBuilding  the wait while the memory is built
 *   5. SetupNotify    allow notifications
 *
 * Every screen has the same top row (back, five progress marks, skip) and one
 * main button at the bottom, so the next step is always in the same place.
 */

const STEPS = ["setup-space", "setup-promise", "setup-apps", "setup-building", "setup-notify"] as const;
const AFTER = "home-a";

function Shell({
  step,
  back,
  backdrop,
  children,
  footer,
}: {
  /** 1 to 5. */
  step: number;
  /** Where the back arrow goes. */
  back: string;
  backdrop?: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}) {
  const nav = useBoardNav();
  const next = STEPS[step] ?? AFTER;

  return (
    <PhoneFrame
      backdrop={
        backdrop ?? (
          <>
            <SilkStill dim={0.5} style={{ height: 380, inset: "0 0 auto 0" }} />
            <div className="onb-topfade" />
            <div className="sm-grain" />
          </>
        )
      }
      className="sm onb set"
    >
      <div className="flex flex-1 flex-col px-6 pb-6">
        <header className="set-top">
          <BackButton onPress={() => nav.go(back)} />
          <div aria-label={`Step ${step} of ${STEPS.length}`} className="set-steps" role="img">
            {STEPS.map((id, i) => (
              <span key={id} data-on={i < step || undefined} />
            ))}
          </div>
          <Press className="sm-link set-skip" onPress={() => nav.go(next)}>
            Skip
          </Press>
        </header>
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="set-foot">{footer}</footer>
      </div>
    </PhoneFrame>
  );
}

/* ---- 1. Personal, Work or both ---- */

type SpaceChoice = "personal" | "work" | "both";

const CHOICES: { id: SpaceChoice; title: string; text: string; icons: GlassName[] }[] = [
  { id: "personal", title: "Personal", text: "Family, friends, home and money.", icons: ["people"] },
  { id: "work", title: "Work", text: "Clients, your team, the company.", icons: ["team"] },
  { id: "both", title: "Both", text: "Two spaces, always kept apart.", icons: ["people", "team"] },
];

export function SetupSpace() {
  const nav = useBoardNav();
  const [choice, setChoice] = useState<SpaceChoice>("personal");

  return (
    <Shell
      back="email-code"
      footer={
        <>
          <p className="set-note">
            <Glass name="eyeOff" size={16} tone="dim" />
            Your team never sees your Personal space.
          </p>
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("setup-promise")}>
            Continue
          </Press>
        </>
      }
      step={1}
    >
      <h1 className="onb-title mt-7">How will you use SlickMemory?</h1>
      <p className="onb-lede">Pick one to start. You can add the other any time.</p>

      <div aria-label="Space" className="set-choices" role="group">
        {CHOICES.map((c) => (
          <Press
            key={c.id}
            aria-pressed={choice === c.id}
            className="set-choice"
            data-on={choice === c.id || undefined}
            onPress={() => setChoice(c.id)}
          >
            <span className="set-choice__icon" data-pair={c.icons.length > 1 || undefined}>
              {c.icons.map((name) => (
                <Glass key={name} name={name} size={c.icons.length > 1 ? 21 : 26} tone={choice === c.id ? "mono" : "brand"} />
              ))}
            </span>
            <span className="set-choice__text">
              <b>{c.title}</b>
              <span>{c.text}</span>
            </span>
            <i aria-hidden="true" className="set-radio">
              <Check className="size-3.5" strokeWidth={3.4} />
            </i>
          </Press>
        ))}
      </div>
    </Shell>
  );
}

/* ---- 2. The promise ---- */

const PROMISES: { icon: GlassName; title: string; text: string }[] = [
  { icon: "approvals", title: "You approve every action", text: "You see the exact words, amount or order first." },
  { icon: "eye", title: "Every fact shows its source", text: "Tap any detail to see where it came from." },
  { icon: "people", title: "Personal stays personal", text: "Your team never sees your Personal space." },
];

export function SetupPromise() {
  const nav = useBoardNav();

  return (
    <Shell
      back="setup-space"
      footer={
        <>
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("setup-apps")}>
            Sounds good
          </Press>
          <Press className="sm-link set-quiet">Read the privacy policy</Press>
        </>
      }
      step={2}
    >
      <div aria-hidden="true" className="set-seal">
        <svg className="absolute inset-0" fill="none" height="176" viewBox="0 0 342 176" width="342">
          <ellipse cx="171" cy="92" rx="128" ry="44" stroke="rgb(255 255 255 / 0.26)" transform="rotate(-10 171 92)" />
        </svg>
        <Planet size={128} style={{ left: 107, top: 26 }} />
        <svg className="absolute inset-0" fill="none" height="176" viewBox="0 0 342 176" width="342">
          <path d="M43 92a128 44 0 0 0 256 0" stroke="rgb(255 255 255 / 0.6)" strokeLinecap="round" strokeWidth="1.5" transform="rotate(-10 171 92)" />
        </svg>
        <span className="set-seal__tick">
          <Check className="size-6" strokeWidth={3.2} />
        </span>
      </div>

      <h1 className="onb-title">Nothing happens without your yes</h1>
      <p className="onb-lede">Before you connect anything, here is how SlickMemory works.</p>

      <ul className="set-promises">
        {PROMISES.map((p) => (
          <li key={p.title}>
            <span className="set-chip">
              <Glass name={p.icon} size={24} />
            </span>
            <span className="set-choice__text">
              <b>{p.title}</b>
              <span>{p.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---- 3. Connect apps ---- */

interface AppRow {
  id: string;
  name: string;
  reads: string;
  icon?: SimpleIcon;
  glass?: GlassName;
}

/** A sample list. Swap in the real set of apps the product supports. */
const APPS: AppRow[] = [
  { id: "gmail", name: "Gmail", reads: "Your emails", icon: siGmail },
  { id: "whatsapp", name: "WhatsApp", reads: "Chats and groups", icon: siWhatsapp },
  { id: "calendar", name: "Google Calendar", reads: "Events and birthdays", icon: siGooglecalendar },
  { id: "drive", name: "Google Drive", reads: "Shared files", icon: siGoogledrive },
  { id: "contacts", name: "Contacts", reads: "Names and numbers", glass: "people" },
];

export function SetupApps() {
  const nav = useBoardNav();
  // Two start as connected so the design shows both states of a row.
  const [on, setOn] = useState<string[]>(["gmail", "whatsapp"]);
  const toggle = (id: string) => setOn((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <Shell
      back="setup-promise"
      footer={
        <>
          <Press className="sm-btn sm-btn--primary" isDisabled={on.length === 0} onPress={() => nav.go("setup-building")}>
            {on.length === 0 ? "Connect one to continue" : `Continue with ${on.length} ${on.length === 1 ? "app" : "apps"}`}
          </Press>
          <Press className="sm-link set-quiet" onPress={() => nav.go("setup-notify")}>
            I&apos;ll do this later
          </Press>
        </>
      }
      step={3}
    >
      <h1 className="onb-title mt-7">Connect your first apps</h1>
      <p className="onb-lede">Two or three is enough to start. SlickMemory only reads what you allow.</p>

      <ul className="set-apps">
        {APPS.map((app) => {
          const linked = on.includes(app.id);
          return (
            <li key={app.id} className="set-app" data-on={linked || undefined}>
              <span className="set-app__logo">
                {app.icon ? (
                  <svg aria-hidden="true" fill={`#${app.icon.hex}`} height="22" viewBox="0 0 24 24" width="22">
                    <path d={app.icon.path} />
                  </svg>
                ) : (
                  <Glass name={app.glass ?? "people"} size={24} />
                )}
              </span>
              <span className="set-choice__text">
                <b>{app.name}</b>
                <span>{app.reads}</span>
              </span>
              <Press
                aria-label={linked ? `Disconnect ${app.name}` : `Connect ${app.name}`}
                className="set-connect"
                data-on={linked || undefined}
                onPress={() => toggle(app.id)}
              >
                {linked ? (
                  <>
                    <Check className="size-3.5" strokeWidth={3.4} />
                    Connected
                  </>
                ) : (
                  "Connect"
                )}
              </Press>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

/* ---- 4. Building the memory ---- */

// Three people, each sitting exactly on the outer ring: the far one smallest, the near one largest.
const FOUND = [
  { ...people[0], x: 50, y: 186, size: 46, at: 8 },
  { ...people[1], x: 297, y: 84, size: 38, at: 26 },
  { ...others[0], x: 247, y: 199, size: 54, at: 44 },
];

const SOURCES = [
  { name: "Gmail", done: "2,340 emails read", from: 0, to: 45 },
  { name: "WhatsApp", done: "86 chats read", from: 45, to: 85 },
  { name: "Calendar", done: "112 events read", from: 85, to: 100 },
];

const TOTAL_PEOPLE = 1284;

export function SetupBuilding() {
  const nav = useBoardNav();
  // On the board this screen holds still part-way through. Opened full screen it runs for real.
  const [progress, setProgress] = useState(nav.live ? 0 : 62);

  useEffect(() => {
    if (!nav.live) return;
    const timer = window.setInterval(() => setProgress((p) => Math.min(100, p + 1)), 90);
    return () => window.clearInterval(timer);
  }, [nav.live]);

  const done = progress >= 100;
  const count = Math.round((TOTAL_PEOPLE * progress) / 100).toLocaleString("en-US");

  return (
    <Shell
      back="setup-apps"
      backdrop={
        <>
          <Silk dim={0.7} />
          <div className="onb-vignette" />
          <div className="set-orbit">
            <svg className="absolute inset-0" fill="none" height="300" viewBox="0 0 390 300" width="390">
              <ellipse cx="195" cy="150" rx="150" ry="62" stroke="rgb(255 255 255 / 0.28)" transform="rotate(-14 195 150)" />
              <ellipse cx="195" cy="150" rx="104" ry="40" stroke="rgb(255 255 255 / 0.2)" strokeDasharray="2 6" strokeLinecap="round" transform="rotate(-14 195 150)" />
            </svg>
            <Planet size={150} style={{ left: 120, top: 75 }} />
            <span className="set-orbit__pulse" />
            <span className="set-orbit__pulse" style={{ animationDelay: "1.6s" }} />
            {FOUND.map((p) => (
              <span
                key={p.id}
                className="set-found"
                data-in={progress >= p.at || undefined}
                style={{ left: p.x, top: p.y, width: p.size + 6, height: p.size + 6 } as CSSProperties}
              >
                <Disc initials={p.initials} name={p.name} photo={p.photo} size={p.size} tone={p.tone} />
              </span>
            ))}
          </div>
          <div className="sm-grain" />
        </>
      }
      footer={
        <>
          <p className="set-note">You can keep going. It finishes in the background.</p>
          <Press className={`sm-btn ${done ? "sm-btn--primary" : "sm-btn--dark"}`} onPress={() => nav.go("setup-notify")}>
            {done ? "See who needs you" : "Continue"}
          </Press>
        </>
      }
      step={4}
    >
      <div className="set-orbit-space" />

      <p aria-live="polite" className="set-count">
        <b className="tabular">{count}</b>
        <span>people found so far</span>
      </p>
      <h1 className="onb-title set-title-sm">{done ? "Your memory is ready" : "Building your memory"}</h1>

      <div aria-label="Progress" aria-valuemax={100} aria-valuemin={0} aria-valuenow={progress} className="set-bar" role="progressbar">
        <span style={{ width: `${progress}%` }} />
      </div>

      <ul className="set-sources">
        {SOURCES.map((s) => {
          const state = progress >= s.to ? "done" : progress >= s.from ? "now" : "wait";
          return (
            <li key={s.name} data-state={state}>
              <i aria-hidden="true">{state === "done" ? <Check className="size-3" strokeWidth={3.4} /> : null}</i>
              <b>{s.name}</b>
              <span>{state === "done" ? s.done : state === "now" ? "Reading now" : "Up next"}</span>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

/* ---- 5. Notifications ---- */

const NUDGES = [
  { title: "Jordan is waiting", text: "You promised the trip photos by tonight.", when: "now" },
  { title: "Draft ready to approve", text: "Reply to Parkview Apts about the lease.", when: "9:02" },
  { title: "Maya's birthday in 9 days", text: "She mentioned a cookbook.", when: "Mon" },
];

export function SetupNotify() {
  const nav = useBoardNav();

  return (
    <Shell
      back="setup-building"
      footer={
        <>
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go(AFTER)}>
            Turn on notifications
          </Press>
          <Press className="sm-link set-quiet" onPress={() => nav.go(AFTER)}>
            Not now
          </Press>
        </>
      }
      step={5}
    >
      <div aria-hidden="true" className="set-nudges">
        {NUDGES.map((n, i) => (
          <div key={n.title} className="set-nudge sm-glass" style={{ "--i": i } as CSSProperties}>
            <LogoMark size={38} />
            <span className="set-choice__text">
              <b>{n.title}</b>
              <span>{n.text}</span>
            </span>
            <small>{n.when}</small>
          </div>
        ))}
      </div>

      <h1 className="onb-title">Know the moment someone needs you</h1>
      <p className="onb-lede">
        A nudge when a promise is due, a draft is ready or a date is coming up. Nothing else.
      </p>
    </Shell>
  );
}
