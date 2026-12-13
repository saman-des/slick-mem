import { useEffect, useState } from "react";

import "@fontsource-variable/manrope/index.css";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import "../setup/setup.css";
import { Silk, SilkStill } from "./art.tsx";
import "./auth.css";
import { LogoMark } from "./parts.tsx";

/*
 * Coming back. What a returning person sees after the text code:
 *
 *   1. Restoring    their memory arrives on this phone
 *   2. Unlock       Face ID (or passcode) every time the app opens
 *   3. SignInAlert  the notification their other phones get
 */

const RESTORED = [
  { total: 214, label: "people" },
  { total: 86, label: "documents" },
  { total: 1204, label: "facts" },
];

/** Bringing the memory to this phone. Moves on by itself when it is done. */
export function Restoring() {
  const nav = useBoardNav();
  // On the board this screen holds still part-way through. Opened full screen it runs for real.
  const [progress, setProgress] = useState(nav.live ? 0 : 68);
  const done = progress >= 100;

  useEffect(() => {
    if (!nav.live) return;
    const timer = window.setInterval(() => setProgress((p) => Math.min(100, p + 2)), 70);
    return () => window.clearInterval(timer);
  }, [nav.live]);

  useEffect(() => {
    if (!nav.live || !done) return;
    const timer = window.setTimeout(() => nav.go("unlock"), 700);
    return () => window.clearTimeout(timer);
  }, [nav, done]);

  return (
    <PhoneFrame
      backdrop={
        <>
          <Silk dim={0.72} />
          <div className="onb-vignette" />
          <div className="sm-grain" />
        </>
      }
      className="sm onb"
    >
      <div className="flex flex-1 flex-col items-center px-6 pb-8 text-center">
        <span className="onb-arrive mt-auto">
          <LogoMark size={76} />
        </span>

        <h1 className="onb-title mt-9">Welcome back, Alex</h1>
        <p aria-live="polite" className="onb-lede">
          {done ? "Your memory is on this phone." : "Bringing your memory to this phone..."}
        </p>

        <div aria-label="Progress" aria-valuemax={100} aria-valuemin={0} aria-valuenow={progress} className="set-bar onb-arrive__bar" role="progressbar">
          <span style={{ width: `${progress}%` }} />
        </div>

        <ul className="onb-stats">
          {RESTORED.map((item) => (
            <li key={item.label}>
              <b className="tabular">{Math.round((item.total * progress) / 100).toLocaleString("en-US")}</b>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>

        <span className="flex-1" />
        <p className="onb-hint text-center">Moves on by itself when done.</p>
      </div>
    </PhoneFrame>
  );
}

/** The lock on the app itself. Shown every time SlickMem is opened. */
export function Unlock() {
  const nav = useBoardNav();

  return (
    <PhoneFrame
      backdrop={
        <>
          <SilkStill dim={0.5} style={{ height: 380, inset: "0 0 auto 0" }} />
          <div className="onb-topfade" />
          <div className="sm-grain" />
        </>
      }
      className="sm onb set"
    >
      <div className="flex flex-1 flex-col px-6 pb-6">
        <div aria-hidden="true" className="set-face onb-unlock__face">
          <span className="set-face__ring" />
          <span className="set-face__ring" style={{ animationDelay: "1.6s" }} />
          <span className="set-face__disc">
            <svg fill="none" height="64" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" viewBox="0 0 48 48" width="64">
              <path d="M6 16v-4a6 6 0 0 1 6-6h4M32 6h4a6 6 0 0 1 6 6v4M42 32v4a6 6 0 0 1-6 6h-4M16 42h-4a6 6 0 0 1-6-6v-4" />
              <path d="M17 19v3.5M31 19v3.5M24 19v7.5h-2.2M17.5 31.5a9.5 9.5 0 0 0 13 0" />
            </svg>
          </span>
        </div>

        <h1 className="onb-title text-center">Unlock SlickMem</h1>
        <p className="onb-lede text-center">Face ID keeps your memory private, every time you open the app.</p>

        <div className="mt-auto flex flex-col gap-3">
          <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("home-brief")}>
            Use Face ID
          </Press>
          <Press className="sm-link set-quiet" onPress={() => nav.go("home-brief")}>
            Use passcode instead
          </Press>
        </div>
      </div>
    </PhoneFrame>
  );
}

/**
 * The phone's own lock screen, on a device that is already signed in, when the
 * account is opened somewhere new. Two answers, the safe one first.
 */
export function SignInAlert() {
  const nav = useBoardNav();

  return (
    <PhoneFrame
      backdrop={
        <>
          <Silk dim={0.6} />
          <div className="onb-vignette" />
          <div className="sm-grain" />
        </>
      }
      className="sm onb"
    >
      <div className="flex flex-1 flex-col px-4 pb-8">
        <div className="onb-lock__clock">
          <Glass name="lock" size={22} tone="mono" />
          <p>Friday, December 11</p>
          <b className="tabular">9:41</b>
        </div>

        <section className="onb-alert sm-glass mt-auto">
          <header>
            <LogoMark size={22} />
            <span>SlickMem</span>
            <small>now</small>
          </header>
          <h1>New sign-in on a Pixel 8 in Chicago</h1>
          <p>If this wasn&apos;t you, sign everyone out right now.</p>
          <div className="onb-alert__actions">
            <Press className="sm-btn sm-btn--white" onPress={() => nav.go("log-in")}>
              This wasn&apos;t me
            </Press>
            <Press className="sm-btn sm-btn--dark" onPress={() => nav.go("unlock")}>
              It was me
            </Press>
          </div>
        </section>
      </div>
    </PhoneFrame>
  );
}
