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
 * Username. One field: what Slick, and anyone you share with, will call you.
 * It is tidied as you type (lower case, no spaces), and the line under the
 * field shows the handle you will get.
 */
export function YourName() {
  const nav = useBoardNav();
  // On the board the screen is shown filled in. Opened full screen it starts empty.
  const [typed, setTyped] = useState(nav.live ? "" : "alex");
  // Letters, numbers, dots and underscores only.
  const name = typed.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 20);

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

        <h1 className="onb-title mt-8">Pick a username</h1>
        <p className="onb-lede">It is what I will call you, and what people see when you share with them.</p>

        <div className="mt-7 flex flex-col gap-4">
          <TextField className="onb-field" name="username" value={name} onChange={setTyped}>
            <Label className="onb-label">Username</Label>
            <Input
              autoCapitalize="none"
              autoComplete="username"
              className="onb-input"
              placeholder="alex"
              spellCheck={false}
            />
          </TextField>
        </div>

        <p aria-live="polite" className="onb-greet">
          <LogoMark size={30} />
          <span>
            <b>{name ? `@${name} is yours.` : "Letters, numbers, dots and underscores."}</b>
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
