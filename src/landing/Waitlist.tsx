import { useId, useState } from "react";

import { Check } from "lucide-react";

import { Press } from "../screens/home/parts.tsx";

/**
 * "Get Slick": one field that takes a phone number or an email, used in the
 * hero and in the closing section.
 *
 * NOT CONNECTED YET. Nothing is stored or sent anywhere: pressing the button
 * only shows the thank-you. Before sharing the page with real visitors, send
 * the value to a real list (a form service, a spreadsheet, a mailing tool) in
 * `submit` below.
 */
export function GetSlick() {
  const id = useId();
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const isEmail = /\S+@\S+\.\S+/.test(value);
  const isPhone = !value.includes("@") && value.replace(/\D/g, "").length >= 7;

  const submit = () => {
    if (!isEmail && !isPhone) {
      setState("error");
      return;
    }
    // TODO: save `value` to the real list here.
    setState("done");
  };

  if (state === "done") {
    return (
      <div className="lp-get-slick">
        <p className="lp-field lp-field--done" role="status">
          <i aria-hidden="true">
            <Check className="size-4" strokeWidth={3.2} />
          </i>
          <span>
            You&apos;re on the list. We&apos;ll {isEmail ? "email" : "text"} you when Slick is ready.
          </span>
        </p>
      </div>
    );
  }

  return (
    <div className="lp-get-slick">
      <form
        noValidate
        className="lp-field"
        data-error={state === "error" || undefined}
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <label className="sr-only" htmlFor={id}>
          Phone number or email
        </label>
        <input
          aria-describedby={state === "error" ? `${id}-err` : undefined}
          aria-invalid={state === "error" || undefined}
          autoComplete="email"
          id={id}
          placeholder="Phone number or email"
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (state === "error") setState("idle");
          }}
        />
        <Press className="sm-btn sm-btn--primary" type="submit">
          Get Slick
        </Press>
      </form>
      {state === "error" ? (
        <p className="lp-field__err" id={`${id}-err`} role="alert">
          Enter a phone number or an email address.
        </p>
      ) : null}
    </div>
  );
}
