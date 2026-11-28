import type { ReactNode } from "react";

import { useRef, useState } from "react";

import { AnimatePresence, motion, useInView } from "motion/react";

import { Auth } from "../screens/auth/Auth.tsx";
import { Code } from "../screens/auth/Code.tsx";
import { HomeA } from "../screens/home/HomeA.tsx";
import { HomeB } from "../screens/home/HomeB.tsx";
import { Device } from "./Device.tsx";
import { Reveal, Words } from "./fx.tsx";

/**
 * "See it on your phone": a short list on the left drives the phone on the
 * right. The highlighted line fills a progress bar, then the next one takes
 * over. Clicking a line jumps straight to it.
 *
 * The phone shows the real screens from the board. They are the current
 * explorations, so swap them here as the final screens get designed.
 */

const ITEMS: { title: string; text: string; screen: ReactNode }[] = [
  {
    title: "Your day, people first",
    text: "Open the app and see who is waiting on you, why, and the one thing to do about it.",
    screen: <HomeA />,
  },
  {
    title: "Suggestions you can act on",
    text: "The assistant offers the next step. It happens only if you say so.",
    screen: <HomeB />,
  },
  {
    title: "Sign in your way",
    text: "Apple, Google, email or a passkey. Setting up takes about a minute.",
    screen: <Auth mode="signup" />,
  },
  {
    title: "Checked before you are in",
    text: "A short code sent to your email confirms it is really you.",
    screen: <Code />,
  },
];

export function Showcase() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });

  return (
    <section className="lp-section">
      <div ref={ref} className="lp-wrap lp-show">
        <div className="lp-show__copy">
          <Words className="lp-h2" text={"Made for the two minutes\nyou actually have"} />
          <Reveal delay={0.1}>
            <p className="lp-lede">Most visits are short: check who needs a reply, approve a draft, ask one question.</p>
          </Reveal>
          <Reveal className="lp-show__list" delay={0.2}>
            {ITEMS.map((item, i) => (
              <button
                key={item.title}
                aria-pressed={i === index}
                className="lp-show__item"
                type="button"
                onClick={() => setIndex(i)}
              >
                <b>{item.title}</b>
                <span className="lp-show__more">
                  <span>{item.text}</span>
                </span>
                <i className="lp-show__track">
                  {i === index ? (
                    <i
                      className="lp-show__fill"
                      style={{ animationPlayState: seen ? "running" : "paused" }}
                      onAnimationEnd={() => setIndex((i + 1) % ITEMS.length)}
                    />
                  ) : null}
                </i>
              </button>
            ))}
          </Reveal>
        </div>
        <Reveal className="lp-show__tile" delay={0.1}>
          <span aria-hidden="true" className="lp-show__glow" />
          <Device className="lp-phone--show">
            <AnimatePresence initial={false}>
              <motion.div
                key={index}
                animate={{ opacity: 1 }}
                className="lp-show__screen"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {ITEMS[index].screen}
              </motion.div>
            </AnimatePresence>
          </Device>
        </Reveal>
      </div>
    </section>
  );
}
