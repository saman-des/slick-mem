import type { ReactNode } from "react";

import { createContext, useCallback, useContext, useRef, useState } from "react";

import { Input, Label, TextField } from "@heroui/react";
import { Check, X } from "lucide-react";

import { LogoMark } from "../screens/auth/parts.tsx";
import { Press } from "../screens/home/parts.tsx";

/**
 * "Join the waitlist": a small window that asks for an email.
 *
 * NOT CONNECTED YET. Nothing is stored or sent anywhere: pressing the button
 * only shows the thank-you. Before sharing the page with real visitors, send
 * the email to a real list (a form service, a spreadsheet, a mailing tool) in
 * `submit` below.
 */

const WaitlistContext = createContext<() => void>(() => {});

/** Opens the waitlist window from anywhere on the page. */
export const useWaitlist = () => useContext(WaitlistContext);

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const valid = /\S+@\S+\.\S+/.test(email);

  const open = useCallback(() => {
    setDone(false);
    dialog.current?.showModal();
    // Start in the email field, not on the close button.
    window.requestAnimationFrame(() => dialog.current?.querySelector("input")?.focus());
  }, []);
  const close = () => dialog.current?.close();

  const submit = () => {
    if (!valid) return;
    // TODO: save `email` to the real waitlist here.
    setDone(true);
  };

  return (
    <WaitlistContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="lp-wait-title"
        className="lp-dialog"
        data-lenis-prevent
        onClick={(e) => {
          // A click on the dimmed area around the card closes it.
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="lp-dialog__card">
          <button aria-label="Close" className="lp-dialog__x" type="button" onClick={close}>
            <X aria-hidden="true" className="size-4" strokeWidth={2.5} />
          </button>

          {done ? (
            <div className="lp-dialog__body">
              <span aria-hidden="true" className="lp-dialog__tick">
                <Check className="size-7" strokeWidth={3} />
              </span>
              <h2 id="lp-wait-title">You&apos;re on the list</h2>
              <p>
                We&apos;ll email <b>{email}</b> when SlickMemory is ready.
              </p>
              <Press className="sm-btn sm-btn--dark" onPress={close}>
                Done
              </Press>
            </div>
          ) : (
            <form
              className="lp-dialog__body"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <LogoMark size={52} />
              <h2 id="lp-wait-title">Be first in line</h2>
              <p>Leave your email and we&apos;ll tell you the moment SlickMemory is ready.</p>
              <TextField className="onb-field" name="email" type="email" value={email} onChange={setEmail}>
                <Label className="onb-label">Email</Label>
                <Input autoComplete="email" className="onb-input" inputMode="email" placeholder="you@example.com" />
              </TextField>
              <Press className="sm-btn sm-btn--primary" isDisabled={!valid} type="submit">
                Join the waitlist
              </Press>
              <small>We&apos;ll only use it to tell you about the launch.</small>
            </form>
          )}
        </div>
      </dialog>
    </WaitlistContext.Provider>
  );
}
