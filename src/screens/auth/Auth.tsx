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
    lede: "We'll text you a code. No password, no forms.",
    next: "text-code",
    swapLead: "Already have an account?",
    swapAction: "Log in",
  },
  login: {
    title: "Welcome back",
    lede: "Log in the same way you signed up. Your memory comes back on any phone.",
    next: "login-code",
    swapLead: "New to SlickMem?",
    swapAction: "Create an account",
  },
} as const;

/**
 * Sign up and Log in. One layout, two wordings: Apple or Google for speed,
 * otherwise a phone number. There is no password anywhere: the next screen
 * asks for a code sent by text.
 */
export function Auth({ mode: initial }: { mode: Mode }) {
  const nav = useBoardNav();
  const [mode, setMode] = useState<Mode>(initial);
  const [phone, setPhone] = useState("");
  const copy = COPY[mode];
  const ready = phone.replace(/\D/g, "").length >= 7;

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

        <Divider>or with your phone number</Divider>

        <TextField className="onb-field onb-phone" name="phone" type="tel" value={phone} onChange={setPhone}>
          <Label className="onb-label">Phone number</Label>
          <span aria-hidden="true" className="onb-code">
            +1
          </span>
          <Input autoComplete="tel-national" className="onb-input" inputMode="tel" placeholder="(415) 555-0134" />
        </TextField>
        <p className="onb-hint">Standard text rates may apply.</p>

        <Press className="sm-btn sm-btn--primary mt-5" isDisabled={!ready} onPress={() => nav.go(copy.next)}>
          Send code
        </Press>

        {mode === "login" ? (
          <p className="onb-note">
            <Glass name="lock" size={18} tone="dim" />
            Your memory is encrypted on our servers, so a new or lost phone isn&apos;t a problem.
          </p>
        ) : null}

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
