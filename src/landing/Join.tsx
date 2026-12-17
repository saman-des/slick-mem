import { useState } from "react";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { PhoneFrame } from "../components/PhoneFrame.tsx";
import { Silk, SilkStill } from "../screens/auth/art.tsx";
import { LogoMark } from "../screens/auth/parts.tsx";
import { Device } from "./Device.tsx";
import { EASE, Reveal, Words } from "./fx.tsx";
import { Page, Pick, useVersion } from "./Page.tsx";
import { GetSlick } from "./Waitlist.tsx";

/**
 * /waitlist: the page the footer's "Waitlist" link opens.
 *
 * THREE VERSIONS TO CHOOSE FROM (switch with the pill at the bottom, or ?v=1..3).
 * The words are the same in all three; only the idea changes:
 *   1. Lock screen: a phone rises over a horizon showing the one message you sign up for.
 *   2. Path: Slick's face, and a line of light through the three steps.
 *   3. Messages: one silk panel where the three steps arrive as notifications.
 * Once one is chosen, delete the other two and the picker.
 */

const TITLE = "Be first to\nhire Slick.";
const LEDE = "SlickMem is almost ready. Join the waitlist and we'll tell you the day it opens, by email or text.";

const NEXT = [
  { title: "You join", text: "Ten seconds. No account and no payment yet.", when: "today" },
  { title: "We tell you once", text: "One email or text the day SlickMem opens. Nothing else.", when: "opening day" },
  { title: "Set up in two minutes", text: "Pick your apps and Slick starts learning.", when: "2 min later" },
];

const VERSIONS = ["Lock screen", "Path", "Messages"];

type Props = { joined: boolean; onJoined: () => void };

function Notice({
  title,
  text,
  when = "now",
  delay = 0,
  done,
}: {
  title: string;
  text: string;
  when?: string;
  delay?: number;
  done?: boolean;
}) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="lp-notice"
      data-done={done || undefined}
      initial={{ opacity: 0, y: -26, scale: 0.94 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      <LogoMark size={38} />
      <span className="lp-notice__text">
        <span className="lp-notice__top">
          <b>SlickMem</b>
          <small>{when}</small>
        </span>
        <b>{title}</b>
        <span>{text}</span>
      </span>
    </motion.div>
  );
}

/* ---- 1. Lock screen ---- */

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
          {joined ? (
            <Notice key="joined" done text="We'll tell you the day Slick opens." title="You're on the waitlist" />
          ) : null}
        </AnimatePresence>
        <Notice delay={0.9} text="Tap to set up in two minutes." title="Slick is ready for you" />
      </div>
    </PhoneFrame>
  );
}

function One({ joined, onJoined }: Props) {
  return (
    <section className="jn jn1">
      <span aria-hidden="true" className="jn__glow" />
      <div className="lp-wrap jn__centre">
        <Words now as="h1" className="lp-h1 jn__title" text={TITLE} />
        <Reveal delay={0.2}>
          <p className="lp-lede">{LEDE}</p>
        </Reveal>
        <Reveal className="jn__form" delay={0.3}>
          <GetSlick onJoined={onJoined} />
        </Reveal>
      </div>
      <div className="jn1__stage">
        <span aria-hidden="true" className="lp-stage__halo" />
        <Reveal className="jn1__phone" delay={0.35} y={90}>
          <Device className="lp-phone--jn1">
            <LockScreen joined={joined} />
          </Device>
        </Reveal>
      </div>
      <div className="jn1__ground">
        <ol className="lp-wrap jn1__steps">
          {NEXT.map((step, i) => (
            <li key={step.title}>
              <Reveal className="jn1__step" delay={0.1 + i * 0.1}>
                <i>{i + 1}</i>
                <b>{step.title}</b>
                <span>{step.text}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---- 2. Path ---- */

function Two({ joined, onJoined }: Props) {
  return (
    <section className="jn jn2">
      <span aria-hidden="true" className="jn__glow" />
      <div className="lp-wrap jn__centre">
        <Reveal className="jn2__orb" y={20}>
          <span aria-hidden="true" className="jn2__ring" />
          <span aria-hidden="true" className="jn2__ring" />
          <span aria-hidden="true" className="jn2__ring" />
          <span aria-hidden="true" className="jn2__halo" />
          <LogoMark size={112} />
        </Reveal>
        <Words now as="h1" className="lp-h1 jn__title" delay={0.15} text={TITLE} />
        <Reveal delay={0.3}>
          <p className="lp-lede">{LEDE}</p>
        </Reveal>
        <Reveal className="jn__form" delay={0.4}>
          <GetSlick onJoined={onJoined} />
        </Reveal>
        <Reveal className="jn2__pathwrap" delay={0.5}>
          <ol className="jn2__path" data-joined={joined || undefined}>
            {NEXT.map((step, i) => (
              <li key={step.title} data-done={(joined && i === 0) || undefined}>
                <i>{joined && i === 0 ? <Check className="size-4" strokeWidth={3.4} /> : i + 1}</i>
                <span>
                  <b>{step.title}</b>
                  {step.text}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- 3. Messages ---- */

function Three({ joined, onJoined }: Props) {
  return (
    <section className="jn jn3">
      <div className="lp-wrap">
        <Reveal className="jn3__panel" y={36}>
          <span aria-hidden="true" className="jn3__art">
            <SilkStill />
            <span className="jn3__shade" />
            <span className="sm-grain" />
          </span>
          <div className="jn3__copy">
            <Words now as="h1" className="lp-h1 jn__title" delay={0.2} text={TITLE} />
            <p className="lp-lede">{LEDE}</p>
            <div className="jn__form jn__form--left">
              <GetSlick onJoined={onJoined} />
            </div>
          </div>
          <div className="jn3__stack">
            {NEXT.map((step, i) =>
              i === 0 && joined ? (
                <Notice key="joined" done text="We'll tell you the day Slick opens." title="You're on the waitlist" />
              ) : (
                <Notice key={step.title} delay={0.5 + i * 0.16} text={step.text} title={step.title} when={step.when} />
              ),
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Join() {
  const [version, setVersion] = useVersion(VERSIONS.length);
  const [joined, setJoined] = useState(false);
  const props = { joined, onJoined: () => setJoined(true) };

  return (
    <Page className="lp-join" title="Join the waitlist · SlickMem">
      {version === 1 ? (
        <One key="1" {...props} />
      ) : version === 2 ? (
        <Two key="2" {...props} />
      ) : (
        <Three key="3" {...props} />
      )}
      <Pick
        names={VERSIONS}
        value={version}
        onChange={(n) => {
          setJoined(false);
          setVersion(n);
        }}
      />
    </Page>
  );
}
