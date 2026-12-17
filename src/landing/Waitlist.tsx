import { useId, useState } from "react";

import { Check } from "lucide-react";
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
        <p className="lp-field lp-field--done" role="status">
          <i aria-hidden="true">
            <Check className="size-4" strokeWidth={3.2} />
          </i>
          <span>
            You&apos;re on the waitlist. We&apos;ll {isEmail ? "email" : "text"} you when Slick opens.
          </span>
        </p>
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
