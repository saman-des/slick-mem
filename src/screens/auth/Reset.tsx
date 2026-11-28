import { useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Input, Label, TextField } from "@heroui/react";
import { Check } from "lucide-react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { Planet, Silk, SilkStill } from "./art.tsx";
import "./auth.css";
import { BackButton, LogoMark } from "./parts.tsx";

/**
 * Forgot password, in four steps:
 *   1. ForgotPassword   type your email
 *   2. Code flow="reset" (in Code.tsx)   type the code we sent
 *   3. NewPassword      choose a new one
 *   4. PasswordUpdated  done, back to Log in
 */

const backdrop = (
  <>
    <SilkStill dim={0.55} style={{ height: 420, inset: "0 0 auto 0" }} />
    <div className="onb-topfade" />
    <div className="sm-grain" />
  </>
);

/** Step 1. Ask for the email the account was made with. */
export function ForgotPassword() {
  const nav = useBoardNav();
  const [email, setEmail] = useState("");
  const ready = /\S+@\S+\.\S+/.test(email);

  return (
    <PhoneFrame backdrop={backdrop} className="sm onb">
      <div className="flex flex-1 flex-col px-6 pb-8">
        <header className="flex items-center justify-between pt-1">
          <BackButton onPress={() => nav.go("log-in")} />
          <LogoMark size={36} />
          <span className="w-11" />
        </header>

        <span className="onb-badge mt-9">
          <Glass name="key" size={30} />
        </span>
        <h1 className="onb-title mt-5">Forgot your password?</h1>
        <p className="onb-lede">Type the email you signed up with. We&apos;ll send a code to reset it.</p>

        <TextField className="onb-field mt-8" name="email" type="email" value={email} onChange={setEmail}>
          <Label className="onb-label">Email</Label>
          <Input autoComplete="email" className="onb-input" inputMode="email" placeholder="you@example.com" />
        </TextField>

        <Press className="sm-btn sm-btn--primary mt-6" isDisabled={!ready} onPress={() => nav.go("reset-code")}>
          Send reset code
        </Press>

        <p className="onb-swap">
          Remembered it?{" "}
          <Press className="sm-link onb-swap__link" onPress={() => nav.go("log-in")}>
            Back to log in
          </Press>
        </p>
      </div>
    </PhoneFrame>
  );
}

/** One line of the password checklist: quiet until the rule is met, then lit. */
function Rule({ met, children }: { met: boolean; children: string }) {
  return (
    <li className="onb-rule" data-met={met || undefined}>
      <i aria-hidden="true">
        <Check className="size-3" strokeWidth={3.4} />
      </i>
      {children}
      <span className="sr-only">{met ? " (done)" : " (not yet)"}</span>
    </li>
  );
}

/** Step 3. Choose the new password, typed twice. */
export function NewPassword() {
  const nav = useBoardNav();
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [shown, setShown] = useState(false);
  const long = first.length >= 8;
  const same = first.length > 0 && first === second;

  return (
    <PhoneFrame backdrop={backdrop} className="sm onb">
      <div className="flex flex-1 flex-col px-6 pb-8">
        <header className="flex items-center justify-between pt-1">
          <BackButton onPress={() => nav.go("reset-code")} />
          <LogoMark size={36} />
          <span className="w-11" />
        </header>

        <h1 className="onb-title mt-8">Set a new password</h1>
        <p className="onb-lede">You&apos;ll use it the next time you log in.</p>

        <div className="mt-7 flex flex-col gap-4">
          <TextField
            className="onb-field onb-pass"
            name="new-password"
            type={shown ? "text" : "password"}
            value={first}
            onChange={setFirst}
          >
            <Label className="onb-label">New password</Label>
            <Input autoComplete="new-password" className="onb-input" placeholder="At least 8 characters" style={{ paddingRight: 56 }} />
            <Press
              isIconOnly
              aria-label={shown ? "Hide password" : "Show password"}
              className="onb-eye"
              onPress={() => setShown((v) => !v)}
            >
              <Glass name={shown ? "eyeOff" : "eye"} size={22} tone="dim" />
            </Press>
          </TextField>

          <TextField className="onb-field" name="confirm-password" type={shown ? "text" : "password"} value={second} onChange={setSecond}>
            <Label className="onb-label">Type it again</Label>
            <Input autoComplete="new-password" className="onb-input" placeholder="Same password" />
          </TextField>
        </div>

        <ul className="onb-rules">
          <Rule met={long}>At least 8 characters</Rule>
          <Rule met={same}>Both passwords match</Rule>
        </ul>

        <Press className="sm-btn sm-btn--primary mt-6" isDisabled={!(long && same)} onPress={() => nav.go("password-updated")}>
          Save new password
        </Press>
      </div>
    </PhoneFrame>
  );
}

/** Step 4. Confirmation. The only way on is back to Log in. */
export function PasswordUpdated() {
  const nav = useBoardNav();

  return (
    <PhoneFrame
      backdrop={
        <>
          <Silk dim={0.8} />
          <div className="onb-vignette" />
          <Planet horizon size={760} style={{ left: -185, bottom: -520 }} />
          <div className="sm-grain" />
        </>
      }
      className="sm onb"
    >
      <div className="flex flex-1 flex-col px-6 pb-8">
        <div className="flex flex-1 flex-col items-center justify-center pb-16 text-center">
          <span aria-hidden="true" className="onb-done">
            <Check className="size-11" strokeWidth={3} />
          </span>
          <h1 className="onb-title mt-8">Password updated</h1>
          <p className="onb-lede">You&apos;re all set. Log in with your new password.</p>
        </div>
        <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("log-in")}>
          Log in
        </Press>
      </div>
    </PhoneFrame>
  );
}
