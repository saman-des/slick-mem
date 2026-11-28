import { useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { InputOTP } from "@heroui/react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { Silk } from "./art.tsx";
import "./auth.css";
import { BackButton, LogoMark } from "./parts.tsx";

/** Email code. Confirms the address after signing up with email and password. */
export function Code() {
  const nav = useBoardNav();
  const [code, setCode] = useState("");
  const done = code.length === 6;

  return (
    <PhoneFrame
      backdrop={
        <>
          <Silk dim={0.55} style={{ height: 420, inset: "0 0 auto 0" }} />
          <div className="onb-topfade" />
          <div className="sm-grain" />
        </>
      }
      className="sm onb"
    >
      <div className="flex flex-1 flex-col px-6 pb-8">
        <header className="flex items-center justify-between pt-1">
          <BackButton onPress={() => nav.go("sign-up")} />
          <LogoMark size={36} />
          <span className="w-11" />
        </header>

        <span className="onb-badge mt-9">
          <Glass name="mail" size={30} />
        </span>
        <h1 className="onb-title mt-5">Check your email</h1>
        <p className="onb-lede">
          We sent a 6-digit code to <b>alex@example.com</b>. It expires in 10 minutes.
        </p>

        <InputOTP aria-label="6-digit code" className="onb-otp" maxLength={6} value={code} onChange={setCode}>
          <InputOTP.Group>
            <InputOTP.Slot index={0} />
            <InputOTP.Slot index={1} />
            <InputOTP.Slot index={2} />
          </InputOTP.Group>
          <InputOTP.Separator />
          <InputOTP.Group>
            <InputOTP.Slot index={3} />
            <InputOTP.Slot index={4} />
            <InputOTP.Slot index={5} />
          </InputOTP.Group>
        </InputOTP>

        <Press className="sm-btn sm-btn--primary mt-7" isDisabled={!done} onPress={() => nav.go("home-d")}>
          Verify and continue
        </Press>
        <Press className="sm-btn sm-btn--dark mt-3">Open my mail app</Press>

        <p className="onb-swap">
          Didn&apos;t get it?{" "}
          <Press className="sm-link onb-swap__link">Send a new code</Press>
        </p>
      </div>
    </PhoneFrame>
  );
}
