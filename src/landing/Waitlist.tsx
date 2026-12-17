import type { CSSProperties } from "react";

import { useId, useState } from "react";

import { Check } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

import { Press } from "../screens/home/parts.tsx";

/**
 * "Join the waitlist": one field that takes a phone number or an email, and a
 * consent box. Used in the hero, in the closing section and on /waitlist.
 *
 * NOT CONNECTED YET. Nothing is stored or sent anywhere: pressing the button
 * only shows the confirmation. Before sharing the page with real visitors, send
 * the value (and the time consent was given) to a real list in `submit` below.
 */
/** Angles of the small sparks that fly off the tick when someone joins. */
const SPARKS = [0, 45, 90, 135, 180, 225, 270, 315];

export function GetSlick({ onJoined }: { onJoined?: () => void }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [state, setState] = useState<"idle" | "bad-contact" | "no-consent" | "done">("idle");

  const isEmail = /\S+@\S+\.\S+/.test(value);
  const isPhone = !value.includes("@") && value.replace(/\D/g, "").length >= 7;

  const submit = () => {
    if (!isEmail && !isPhone) {
      setState("bad-contact");
      return;
    }
    if (!agreed) {
      setState("no-consent");
      return;
    }
    // TODO: save `value`, and that consent was given and when, to the real list here.
    setState("done");
    onJoined?.();
  };

  if (state === "done") {
    return (
      <div className="lp-get-slick">
        <motion.p
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="lp-field lp-field--done"
          initial={{ opacity: 0, scale: 0.82, y: 10 }}
          role="status"
          transition={{ type: "spring", duration: 0.75, bounce: 0.45 }}
        >
          <span aria-hidden="true" className="lp-done__sweep" />
          <i aria-hidden="true">
            <span className="lp-done__ring" />
            <span className="lp-done__ring lp-done__ring--late" />
            {SPARKS.map((deg) => (
              <span key={deg} className="lp-done__spark" style={{ "--a": `${deg}deg` } as CSSProperties} />
            ))}
            <svg fill="none" height="16" viewBox="0 0 24 24" width="16">
              <motion.path
                animate={{ pathLength: 1 }}
                d="M5 12.5l4.6 4.6L19 7.4"
                initial={{ pathLength: 0 }}
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3.4"
                transition={{ duration: 0.42, delay: 0.28, ease: "easeOut" }}
              />
            </svg>
          </i>
          <motion.span animate={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: -8 }} transition={{ duration: 0.5, delay: 0.3 }}>
            You&apos;re on the waitlist. We&apos;ll {isEmail ? "email" : "text"} you when Slick opens.
          </motion.span>
        </motion.p>
      </div>
    );
  }

  const error =
    state === "bad-contact"
      ? "Enter a phone number or an email address."
      : state === "no-consent"
        ? "Tick the box so we can contact you."
        : null;

  return (
    <div className="lp-get-slick">
      <form
        noValidate
        className="lp-waitform"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="lp-field" data-error={state === "bad-contact" || undefined}>
          <label className="sr-only" htmlFor={id}>
            Phone number or email
          </label>
          <input
            aria-describedby={error ? `${id}-err` : undefined}
            aria-invalid={state === "bad-contact" || undefined}
            autoComplete="email"
            id={id}
            placeholder="Phone number or email"
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (state === "bad-contact") setState("idle");
            }}
          />
          <Press className="sm-btn sm-btn--primary" type="submit">
            Join waitlist
          </Press>
        </div>
        <label className="lp-consent" data-error={state === "no-consent" || undefined}>
          <input
            checked={agreed}
            className="sr-only"
            type="checkbox"
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (state === "no-consent") setState("idle");
            }}
          />
          <span aria-hidden="true" className="lp-consent__box">
            <Check className="size-3" strokeWidth={3.6} />
          </span>
          <span>
            Contact me when SlickMem opens. I agree to the{" "}
            <Link className="lp-consent__link" to="/privacy">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
      </form>
      {error ? (
        <p className="lp-field__err" id={`${id}-err`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
