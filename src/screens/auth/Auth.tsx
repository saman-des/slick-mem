import { useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Input, Label, TextField } from "@heroui/react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { SilkStill } from "./art.tsx";
import "./auth.css";
import { AppleLogo, BackButton, Divider, GoogleLogo, LogoMark } from "./parts.tsx";

type Mode = "signup" | "login";

const COPY = {
  signup: {
    title: "Create your account",
    lede: "It takes about a minute.",
    action: "Create account",
    passwordHint: "At least 8 characters",
    swapLead: "Already have an account?",
    swapAction: "Log in",
  },
  login: {
    title: "Welcome back",
    lede: "Log in to pick up where you left off.",
    action: "Log in",
    passwordHint: "Your password",
    swapLead: "New to SlickMemory?",
    swapAction: "Create an account",
  },
} as const;

/**
 * Sign up and Log in. One layout, two wordings: Apple or Google for speed,
 * otherwise email and password. Signing up continues to the email code screen
 * to confirm the address; logging in goes straight in.
 */
export function Auth({ mode: initial }: { mode: Mode }) {
  const nav = useBoardNav();
  const [mode, setMode] = useState<Mode>(initial);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shown, setShown] = useState(false);
  const copy = COPY[mode];
  const ready = /\S+@\S+\.\S+/.test(email) && password.length >= (mode === "signup" ? 8 : 1);

  const swap = () => {
    const next = mode === "signup" ? "login" : "signup";
    // Full screen: move to the other screen. On the board: just flip the wording.
    if (nav.live) nav.go(next === "signup" ? "sign-up" : "log-in");
    else setMode(next);
  };

  return (
    <PhoneFrame
      backdrop={
        <>
          <SilkStill dim={0.55} style={{ height: 420, inset: "0 0 auto 0" }} />
          <div className="onb-topfade" />
          <div className="sm-grain" />
        </>
      }
      className="sm onb"
    >
      <div className="flex flex-1 flex-col px-6 pb-6">
        <header className="flex items-center justify-between pt-1">
          <BackButton onPress={() => nav.go("welcome")} />
          <LogoMark size={36} />
          <span className="w-11" />
        </header>

        <h1 className="onb-title mt-8">{copy.title}</h1>
        <p className="onb-lede">{copy.lede}</p>

        <div className="onb-social mt-7">
          <Press aria-label="Continue with Apple" className="sm-btn sm-btn--white">
            <AppleLogo />
            Apple
          </Press>
          <Press aria-label="Continue with Google" className="sm-btn sm-btn--dark">
            <GoogleLogo />
            Google
          </Press>
        </div>

        <Divider>or with your email</Divider>

        <div className="flex flex-col gap-4">
          <TextField className="onb-field" name="email" type="email" value={email} onChange={setEmail}>
            <Label className="onb-label">Email</Label>
            <Input autoComplete="email" className="onb-input" inputMode="email" placeholder="you@example.com" />
          </TextField>

          <TextField
            className="onb-field onb-pass"
            name="password"
            type={shown ? "text" : "password"}
            value={password}
            onChange={setPassword}
          >
            <Label className="onb-label">Password</Label>
            <Input
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              className="onb-input"
              placeholder={copy.passwordHint}
              style={{ paddingRight: 56 }}
            />
            <Press
              isIconOnly
              aria-label={shown ? "Hide password" : "Show password"}
              className="onb-eye"
              onPress={() => setShown((v) => !v)}
            >
              <Glass name={shown ? "eyeOff" : "eye"} size={22} tone="dim" />
            </Press>
          </TextField>
        </div>

        {mode === "login" ? (
          <Press className="sm-link onb-forgot" onPress={() => nav.go("forgot-password")}>
            Forgot password?
          </Press>
        ) : null}

        <Press
          className={`sm-btn sm-btn--primary ${mode === "login" ? "mt-2" : "mt-5"}`}
          isDisabled={!ready}
          onPress={() => nav.go(mode === "signup" ? "email-code" : "home-d")}
        >
          {copy.action}
        </Press>

        <Press className="sm-link onb-passkey mt-3">
          <Glass name="key" size={22} />
          Use a passkey instead
        </Press>

        <p className="onb-swap">
          {copy.swapLead}{" "}
          <Press className="sm-link onb-swap__link" onPress={swap}>
            {copy.swapAction}
          </Press>
        </p>
      </div>
    </PhoneFrame>
  );
}
