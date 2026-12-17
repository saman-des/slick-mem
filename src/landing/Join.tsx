import "@fontsource-variable/manrope/index.css";
import "lenis/dist/lenis.css";

import { useCallback, useEffect, useState } from "react";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useNavigate } from "react-router";

import { PhoneFrame } from "../components/PhoneFrame.tsx";
import { Silk } from "../screens/auth/art.tsx";
import "../screens/auth/auth.css";
import { LogoMark } from "../screens/auth/parts.tsx";
import "../screens/home/home.css";
import { Footer } from "./Close.tsx";
import { Device } from "./Device.tsx";
import { EASE, GoContext, Reveal, Words, useLenis } from "./fx.tsx";
import { Nav } from "./Landing.tsx";
import "./landing.css";
import { GetSlick } from "./Waitlist.tsx";

/**
 * /waitlist: the page the footer's "Waitlist" link opens.
 *
 * The idea: a phone's lock screen showing the one message a visitor is
 * signing up for, "Slick is ready". When they join, a second notification
 * lands on top of it to say they are on the list.
 */

const NEXT = [
  { title: "You join", text: "Ten seconds. No account and no payment yet." },
  { title: "We tell you once", text: "One email or text the day SlickMem opens. Nothing else." },
  { title: "Set up in two minutes", text: "Pick your apps and Slick starts learning." },
];

function Notice({ title, text, delay = 0 }: { title: string; text: string; delay?: number }) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="lp-notice"
      initial={{ opacity: 0, y: -26, scale: 0.94 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      <LogoMark size={38} />
      <span className="lp-notice__text">
        <span className="lp-notice__top">
          <b>SlickMem</b>
          <small>now</small>
        </span>
        <b>{title}</b>
        <span>{text}</span>
      </span>
    </motion.div>
  );
}

function LockScreen({ joined }: { joined: boolean }) {
  return (
    <PhoneFrame
      backdrop={
        <>
          <Silk dim={0.85} />
          <div className="onb-vignette" />
          <div className="sm-grain" />
        </>
      }
      className="sm lp-lockscreen"
    >
      <div className="lp-lockscreen__clock">
        <p className="lp-lockscreen__date">Saturday, December 12</p>
        <p className="lp-lockscreen__time">9:41</p>
      </div>
      <div className="lp-lockscreen__stack">
        <AnimatePresence initial={false}>
          {joined ? <Notice key="joined" text="We'll tell you the day Slick opens." title="You're on the waitlist" /> : null}
        </AnimatePresence>
        <Notice delay={0.9} text="Tap to set up in two minutes." title="Slick is ready for you" />
      </div>
    </PhoneFrame>
  );
}

export function Join() {
  const navigate = useNavigate();
  useLenis();
  const [joined, setJoined] = useState(false);

  // The top bar's links belong to the landing page, so from here they go back to it.
  const go = useCallback((id: string) => navigate(id === "top" ? "/" : `/#${id}`), [navigate]);

  useEffect(() => {
    document.title = "Join the waitlist · SlickMem";
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GoContext.Provider value={go}>
        <div className="sm lp lp-join">
          <Nav />
          <main>
            <section className="lp-join__hero">
              <span aria-hidden="true" className="lp-legal__glow" />
              <div className="lp-wrap lp-join__grid">
                <div className="lp-join__copy">
                  <Words now as="h1" className="lp-h1 lp-join__title" text={"Be first to\nhire Slick."} />
                  <Reveal delay={0.2}>
                    <p className="lp-lede">
                      SlickMem is almost ready. Join the waitlist and we&apos;ll tell you the day it opens, by email or text.
                    </p>
                  </Reveal>
                  <Reveal className="lp-join__form" delay={0.3}>
                    <GetSlick onJoined={() => setJoined(true)} />
                  </Reveal>
                  <ol className="lp-join__next">
                    {NEXT.map((step, i) => (
                      <li key={step.title}>
                        <Reveal className="lp-join__step" delay={0.4 + i * 0.08}>
                          <i>{i + 1}</i>
                          <span>
                            <b>{step.title}</b>
                            {step.text}
                          </span>
                        </Reveal>
                      </li>
                    ))}
                  </ol>
                </div>
                <Reveal className="lp-join__phone" delay={0.2} y={60}>
                  <span aria-hidden="true" className="lp-stage__halo" />
                  <Device className="lp-phone--join">
                    <LockScreen joined={joined} />
                  </Device>
                </Reveal>
              </div>
            </section>
          </main>
          <Footer />
        </div>
      </GoContext.Provider>
    </MotionConfig>
  );
}
