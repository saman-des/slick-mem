import type { ReactNode } from "react";

import { useRef, useState } from "react";

import { AnimatePresence, motion, useInView } from "motion/react";

import { Auth } from "../screens/auth/Auth.tsx";
import { HomeBrief } from "../screens/home/HomeBrief.tsx";
import { SetupFound, SetupPromise } from "../screens/setup/Setup.tsx";
import { Device } from "./Device.tsx";
import { Reveal, Words } from "./fx.tsx";

/**
 * "See it on your phone": a short list on the left drives the phone on the
 * right. The highlighted line fills a progress bar, then the next one takes
 * over. Clicking a line jumps straight to it.
 *
 * The phone shows the real screens from the board, so it updates as they do.
 */

const ITEMS: { title: string; text: string; screen: ReactNode }[] = [
  {
    title: "A brief, not an empty box",
    text: "Open the app and see what Slick got ready overnight, one decision per card.",
    screen: <HomeBrief />,
  },
  {
    title: "It knows your life in minutes",
    text: "Connect two or three apps and Slick shows you what it found, before you ask for anything.",
    screen: <SetupFound />,
  },
  {
    title: "A promise before you start",
    text: "Your memory lives on your phone, only you hold the key, and nothing happens without your OK.",
    screen: <SetupPromise />,
  },
  {
    title: "No password to remember",
    text: "Sign up with Apple, Google or your phone number. A short code by text confirms it is you.",
    screen: <Auth mode="signup" />,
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
            <p className="lp-lede">Most visits are short: read the brief, make a few calls, get on with your day.</p>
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
