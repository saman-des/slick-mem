import { useState } from "react";

import { Check } from "lucide-react";

import { LogoMark } from "../screens/auth/parts.tsx";
import { Reveal, Words } from "./fx.tsx";
import { Page } from "./Page.tsx";
import { GetSlick } from "./Waitlist.tsx";

/**
 * /waitlist: the page the footer's "Waitlist" link opens.
 *
 * The idea: Slick's face, awake and waiting, with slow dotted orbits and soft
 * waves of light around it. Under the form, the three things that happen next.
 * Joining ticks the first one.
 */

const NEXT = [
  { title: "You join", text: "Ten seconds. No account and no payment yet." },
  { title: "We tell you once", text: "One email or text the day SlickMem opens. Nothing else." },
  { title: "Set up in two minutes", text: "Pick your apps and Slick starts learning." },
];

/** Slick's face with its light: a breathing glow, two soft waves, and two slow dotted orbits. */
export function Beacon({ size = 112 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="jn__beacon" style={{ width: size, height: size }}>
      <svg className="jn__orbits" fill="none" viewBox="0 0 520 520">
        <g className="jn__orbit">
          <circle
            cx="260"
            cy="260"
            r="132"
            stroke="rgb(255 255 255 / 0.24)"
            strokeDasharray="1.5 8"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <circle cx="392" cy="260" fill="#cfe1ff" r="3.5" />
        </g>
        <g className="jn__orbit jn__orbit--far">
          <circle
            cx="260"
            cy="260"
            r="216"
            stroke="rgb(255 255 255 / 0.15)"
            strokeDasharray="1.5 11"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <circle cx="44" cy="260" fill="#8cb8ff" r="3" />
        </g>
      </svg>
      <span className="jn__wave" />
      <span className="jn__wave jn__wave--late" />
      <span className="jn__halo" />
      <LogoMark size={size} />
    </span>
  );
}

export function Join() {
  const [joined, setJoined] = useState(false);

  return (
    <Page className="lp-join" title="Join the waitlist · SlickMem">
      <section className="jn">
        <span aria-hidden="true" className="jn__glow" />
        <div className="lp-wrap jn__centre">
          <Reveal className="jn__beaconWrap" y={20}>
            <Beacon />
          </Reveal>
          <Words now as="h1" className="lp-h1 jn__title" delay={0.15} text={"Be first to\nhire Slick."} />
          <Reveal delay={0.3}>
            <p className="lp-lede">
              SlickMem is almost ready. Join the waitlist and we&apos;ll tell you the day it opens, by email or text.
            </p>
          </Reveal>
          <Reveal className="jn__form" delay={0.4}>
            <GetSlick onJoined={() => setJoined(true)} />
          </Reveal>
        </div>
        <ol className="lp-wrap jn__steps">
          {NEXT.map((step, i) => {
            const done = joined && i === 0;
            return (
              <li key={step.title}>
                <Reveal className="jn__step" delay={0.5 + i * 0.1}>
                  <i data-done={done || undefined}>{done ? <Check className="size-4" strokeWidth={3.4} /> : i + 1}</i>
                  <b>{step.title}</b>
                  <span>{step.text}</span>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>
    </Page>
  );
}
