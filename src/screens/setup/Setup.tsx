import type { CSSProperties, ReactNode } from "react";

import { useEffect, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Check } from "lucide-react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { Planet, Silk, SilkStill } from "../auth/art.tsx";
import "../auth/auth.css";
import { BackButton, LogoMark } from "../auth/parts.tsx";
import { others, people } from "../home/data.ts";
import "../home/home.css";
import { Glass, type GlassName } from "../home/icons.tsx";
import { Disc, Press } from "../home/parts.tsx";
import { AppLogo, type LogoName } from "./logos.tsx";
import "./setup.css";

/**
 * First-time setup: the six screens between "account created" and Home.
 *
 *   1. SetupPromise   the promise about your data
 *   2. SetupApps      pick the apps Slick learns from
 *   3. SetupBuilding  the wait while the memory is built
 *   4. SetupFound     a first look at what the memory holds
 *   5. SetupFaceId    choose Face ID for opening the app
 *   6. SetupNotify    allow notifications
 *
 * Every screen has the same top row (back, six progress marks, skip) and one
 * main button at the bottom, so the next step is always in the same place.
 */

const STEPS = ["setup-promise", "setup-apps", "setup-building", "setup-found", "setup-faceid", "setup-notify"] as const;
const AFTER = "home";

function Shell({
  step,
  back,
  backdrop,
  children,
  footer,
}: {
  /** 1 to 6. */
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

/* ---- 2. The promise ---- */

const PROMISES: { icon: GlassName; title: string; text: string }[] = [
  { icon: "lock", title: "Encrypted", text: "On its way to us and while it is stored." },
  { icon: "money", title: "Never sold", text: "No ads. Your data is not our product." },
  { icon: "eyeOff", title: "Never used to train AI", text: "Not ours, not anyone else's." },
  { icon: "remove", title: "Delete anytime", text: "Everything, in one tap." },
];

export function SetupPromise() {
  const nav = useBoardNav();

  return (
    <Shell
      back="your-name"
      footer={
        <>
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("setup-apps")}>
            Sounds good
          </Press>
          <Press className="sm-link set-quiet">Read the privacy policy</Press>
        </>
      }
      step={1}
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

      <h1 className="onb-title">Your life stays yours</h1>
      <p className="onb-lede">One promise before we start. No questionnaire.</p>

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
      <p className="set-pledge">Money, messages and bookings always wait for your OK.</p>
    </Shell>
  );
}

/* ---- 2. Pick apps ---- */

interface AppChoice {
  id: string;
  name: string;
  /** The app's real logo. Left out only where there is no single brand to show. */
  logo?: LogoName;
  /** Only on the Pro plan. */
  pro?: boolean;
  /** Already on the phone, so it connects without a sign-in. Marked with a dot. */
  onPhone?: boolean;
}

/** A sample list. Swap in the real set of apps the product supports. */
const APP_GROUPS: { title: string; apps: AppChoice[] }[] = [
  {
    title: "Mail",
    apps: [
      { id: "gmail", name: "Gmail", logo: "gmail" },
      { id: "outlook", name: "Outlook", logo: "outlook" },
      { id: "apple-mail", name: "Apple Mail", logo: "apple", onPhone: true },
      { id: "yahoo", name: "Yahoo Mail", logo: "yahoo" },
    ],
  },
  {
    title: "Chat",
    apps: [
      { id: "imessage", name: "iMessage", logo: "imessage", onPhone: true },
      { id: "whatsapp", name: "WhatsApp", logo: "whatsapp" },
      { id: "slack", name: "Slack", logo: "slack" },
      { id: "discord", name: "Discord", logo: "discord" },
    ],
  },
  {
    title: "Calendar & contacts",
    apps: [
      { id: "google-calendar", name: "Google Calendar", logo: "googleCalendar" },
      { id: "apple-calendar", name: "Apple Calendar", logo: "apple", onPhone: true },
      { id: "contacts", name: "Contacts", logo: "apple", onPhone: true },
    ],
  },
  {
    title: "Notes & files",
    apps: [
      { id: "notion", name: "Notion", logo: "notion" },
      { id: "drive", name: "Google Drive", logo: "googleDrive" },
      { id: "apple-notes", name: "Apple Notes", logo: "apple", onPhone: true },
      { id: "dropbox", name: "Dropbox", logo: "dropbox" },
    ],
  },
  {
    title: "Money",
    apps: [
      { id: "chase", name: "Chase", logo: "chase" },
      { id: "bank", name: "Any bank", pro: true },
    ],
  },
];

export function SetupApps() {
  const nav = useBoardNav();
  // Five start picked so the design shows both states of a row.
  const [on, setOn] = useState<string[]>(["gmail", "imessage", "whatsapp", "google-calendar", "contacts"]);
  const toggle = (id: string) => setOn((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <Shell
      back="setup-promise"
      footer={
        <Press className="sm-btn sm-btn--primary" isDisabled={on.length === 0} onPress={() => nav.go("setup-building")}>
          {on.length === 0 ? "Pick one to continue" : `Connect ${on.length} ${on.length === 1 ? "app" : "apps"}`}
        </Press>
      }
      step={2}
    >
      <h1 className="onb-title set-title-fit mt-4">What should I learn from?</h1>
      <p className="onb-lede">Pick any. Change them anytime.</p>

      <div className="set-groups">
        {APP_GROUPS.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <div className="set-picks">
              {group.apps.map((app) => {
                const picked = on.includes(app.id);
                return (
                  <Press
                    key={app.id}
                    aria-pressed={picked}
                    className="set-pick"
                    data-on={picked || undefined}
                    isDisabled={app.pro}
                    onPress={() => toggle(app.id)}
                  >
                    <span className="set-pick__logo">
                      {app.logo ? <AppLogo name={app.logo} size={20} /> : <Glass name="money" size={20} tone="dim" />}
                    </span>
                    <span className="set-pick__name">
                      {app.name}
                      {app.onPhone ? <span aria-label="already on your phone" className="set-dot" role="img" /> : null}
                    </span>
                    {app.pro ? (
                      <em>Pro</em>
                    ) : (
                      <i aria-hidden="true">{picked ? <Check className="size-3" strokeWidth={3.6} /> : null}</i>
                    )}
                  </Press>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <p className="set-key">
        <span aria-hidden="true" className="set-dot" />
        Already on your phone, no sign-in needed
      </p>
    </Shell>
  );
}

/* ---- 3. Building the memory ---- */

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

  // Moves on by itself once the memory is built.
  useEffect(() => {
    if (!nav.live || !done) return;
    const timer = window.setTimeout(() => nav.go("setup-found"), 900);
    return () => window.clearTimeout(timer);
  }, [nav, done]);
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
          <p className="set-note">Moves on by itself when done.</p>
          <Press className={`sm-btn ${done ? "sm-btn--primary" : "sm-btn--dark"}`} onPress={() => nav.go("setup-found")}>
            Continue
          </Press>
        </>
      }
      step={3}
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

/* ---- 4. What Slick found ---- */

export function SetupFound() {
  const nav = useBoardNav();
  const jt = people[0];
  const finds: { icon?: GlassName; title: string; text: string }[] = [
    { title: "Jordan is in 3 of your apps", text: "Gmail, WhatsApp, Contacts. Now one person." },
    { icon: "money", title: "Rent, $1,200, due Friday", text: "From your Chase emails." },
    { icon: "mail", title: "3 emails are waiting on you", text: "I drafted replies. Nothing sent." },
    { icon: "bell", title: "You promised Maya the trip photos", text: "Messages, Tuesday." },
  ];

  return (
    <Shell
      back="setup-building"
      footer={
        <>
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("setup-faceid")}>
            Continue
          </Press>
        </>
      }
      step={4}
    >
      <h1 className="onb-title mt-7">Here&apos;s what I found</h1>
      <p className="onb-lede">Every item links back to where it came from.</p>

      <ul className="set-apps">
        {finds.map((f) => (
          <li key={f.title} className="set-app">
            {f.icon ? (
              <span className="set-chip set-chip--sm">
                <Glass name={f.icon} size={22} />
              </span>
            ) : (
              <Disc initials={jt.initials} name={jt.name} photo={jt.photo} size={46} tone={jt.tone} />
            )}
            <span className="set-choice__text">
              <b>{f.title}</b>
              <span>{f.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---- 5. Face ID ---- */

export function SetupFaceId() {
  const nav = useBoardNav();

  return (
    <Shell
      back="setup-found"
      footer={
        <>
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("setup-notify")}>
            Use Face ID
          </Press>
          <Press className="sm-link set-quiet" onPress={() => nav.go("setup-notify")}>
            Not now
          </Press>
        </>
      }
      step={5}
    >
      <div aria-hidden="true" className="set-face">
        <span className="set-face__ring" />
        <span className="set-face__ring" style={{ animationDelay: "1.6s" }} />
        <span className="set-face__disc">
          <svg fill="none" height="64" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" viewBox="0 0 48 48" width="64">
            <path d="M6 16v-4a6 6 0 0 1 6-6h4M32 6h4a6 6 0 0 1 6 6v4M42 32v4a6 6 0 0 1-6 6h-4M16 42h-4a6 6 0 0 1-6-6v-4" />
            <path d="M17 19v3.5M31 19v3.5M24 19v7.5h-2.2M17.5 31.5a9.5 9.5 0 0 0 13 0" />
          </svg>
        </span>
      </div>

      <h1 className="onb-title">Open Slick with a glance</h1>
      <p className="onb-lede">
        Face ID keeps your memory private every time you open the app. Payments always ask for Face ID, whichever you choose.
      </p>
    </Shell>
  );
}

/* ---- 6. Notifications ---- */

const NUDGES = [
  { title: "Rent is due Friday", text: "Pay $1,200 now?", when: "now" },
  { title: "Reply ready for JT", text: "Send the Q4 deck? Tap to approve.", when: "9:02" },
  { title: "Your 10K, week 4", text: "Rain Saturday. Run Sunday instead?", when: "Mon" },
];

export function SetupNotify() {
  const nav = useBoardNav();

  return (
    <Shell
      back="setup-faceid"
      footer={
        <>
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go(AFTER)}>
            Allow notifications
          </Press>
          <Press className="sm-link set-quiet" onPress={() => nav.go(AFTER)}>
            Not now
          </Press>
        </>
      }
      step={6}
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

      <h1 className="onb-title">Let Slick tap you on the shoulder</h1>
      <p className="onb-lede">
        Only when something needs you: a bill due, a reply to approve, a check-in on a decision. Never ads.
      </p>
      <p className="set-pledge">One Brief a day by default. You can change it anytime in your profile.</p>
    </Shell>
  );
}
