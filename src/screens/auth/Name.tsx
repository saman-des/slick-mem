import { useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Input, Label, TextField } from "@heroui/react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "../home/home.css";
import { Press } from "../home/parts.tsx";
import { SilkStill } from "./art.tsx";
import "./auth.css";
import { BackButton, LogoMark } from "./parts.tsx";

/**
 * Your name. Only people who sign up with a phone number see this: Apple and
 * Google already pass a name along. The line under the fields shows how Slick
 * will greet them, and changes as they type.
 */
export function YourName() {
  const nav = useBoardNav();
  // On the board the screen is shown filled in. Opened full screen it starts empty.
  const [first, setFirst] = useState(nav.live ? "" : "Alex");
  const [last, setLast] = useState("");
  const name = first.trim();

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
          <BackButton onPress={() => nav.go("text-code")} />
          <LogoMark size={36} />
          <span className="w-11" />
        </header>

        <h1 className="onb-title mt-8">What should I call you?</h1>
        <p className="onb-lede">Apple and Google tell me your name. With a phone number, I just ask.</p>

        <div className="mt-7 flex flex-col gap-4">
          <TextField className="onb-field" name="first-name" value={first} onChange={setFirst}>
            <Label className="onb-label">First name</Label>
            <Input autoComplete="given-name" className="onb-input" placeholder="Alex" />
          </TextField>
          <TextField className="onb-field" name="last-name" value={last} onChange={setLast}>
            <Label className="onb-label">Last name (optional)</Label>
            <Input autoComplete="family-name" className="onb-input" />
          </TextField>
        </div>

        <p aria-live="polite" className="onb-greet">
          <LogoMark size={30} />
          <span>
            <b>&ldquo;Morning{name ? `, ${name}` : ""}.&rdquo;</b>
            You can change it anytime in your profile.
          </span>
        </p>

        <Press className="sm-btn sm-btn--primary mt-auto" isDisabled={!name} onPress={() => nav.go("setup-promise")}>
          Continue
        </Press>
      </div>
    </PhoneFrame>
  );
}
