import "@fontsource-variable/manrope/index.css";
import "lenis/dist/lenis.css";

import { useCallback, useEffect, useRef, useState } from "react";

import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { useLocation } from "react-router";
import { siWhatsapp } from "simple-icons";

import { Silk } from "../screens/auth/art.tsx";
import "../screens/auth/auth.css";
import { LogoMark, Wordmark } from "../screens/auth/parts.tsx";
import { draft, people } from "../screens/home/data.ts";
import "../screens/home/home.css";
import { HomeD } from "../screens/home/HomeD.tsx";
import { Glass } from "../screens/home/icons.tsx";
import { Disc, Press, Tag } from "../screens/home/parts.tsx";
import { Bento } from "./Bento.tsx";
import { APPS, Logo } from "./brands.tsx";
import { Download, Faq, Footer, Pricing } from "./Close.tsx";
import { Device } from "./Device.tsx";
import { EASE, GoContext, Reveal, Words, useGo, useLenis, usePhase, useTyped } from "./fx.tsx";
import "./landing.css";
import { Compare, Integrations, Promises } from "./More.tsx";
import { Showcase } from "./Showcase.tsx";
import { Steps } from "./Steps.tsx";
import { WaitlistProvider, useWaitlist } from "./Waitlist.tsx";

/**
 * The SlickMemory landing page (a website, not an app screen).
 *
 * It follows the structure and motion of the Forgesite reference, in the
 * app's own look: Manrope, blue light on near-black, lit glass, pill buttons.
 * Every phone on the page shows a real screen from the board.
 *
 * All text, prices and the list of apps are sample content.
 */

const LINKS = [
  ["how", "How it works"],
  ["features", "Features"],
  ["apps", "Apps"],
  ["pricing", "Pricing"],
  ["faq", "FAQ"],
] as const;

/** The top bar. Also used on the Privacy, Terms and Security pages. */
export function Nav() {
  const go = useGo();
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for whichever section is crossing the middle of the window.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["top", ...LINKS.map(([id]) => id), "download"]) {
      const el = document.getElementById(id);
      if (el) watcher.observe(el);
    }
    return () => watcher.disconnect();
  }, []);

  const jump = (id: string) => (e: { preventDefault: () => void }) => {
    e.preventDefault();
    go(id);
  };

  return (
    <header className="lp-nav" data-stuck={stuck || undefined}>
      <div className="lp-wrap lp-nav__row">
        <a aria-label="SlickMemory, back to top" className="lp-brand" href="#top" onClick={jump("top")}>
          <LogoMark size={34} />
          <Wordmark size={19} />
        </a>
        <nav aria-label="Sections" className="lp-nav__pill">
          {LINKS.map(([id, label]) => (
            <a key={id} className="lp-nav__link" data-active={active === id || undefined} href={`#${id}`} onClick={jump(id)}>
              {active === id ? (
                <motion.span className="lp-nav__thumb" layoutId="lp-nav-thumb" transition={{ type: "spring", duration: 0.5, bounce: 0.18 }} />
              ) : null}
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <Press className="sm-btn sm-btn--primary lp-btn-sm" onPress={() => go("download")}>
          Download app
        </Press>
      </div>
    </header>
  );
}

/* ---- Hero ---- */

const QUESTIONS = ["What did I promise Jordan?", "When is Maya's birthday?", "Who am I waiting on this week?"];
const QUESTION_TIMES = QUESTIONS.map(() => 3600);

function AskCard() {
  const step = usePhase(QUESTION_TIMES, true);
  const typed = useTyped(QUESTIONS[step], true, 46);

  return (
    <div className="lp-askbar">
      <Glass name="assistant" size={20} />
      <span className="lp-askbar__text">
        {typed}
        <i className="lp-caret" />
      </span>
      <i className="lp-askbar__mic">
        <Glass name="mic" size={18} tone="mono" />
      </i>
    </div>
  );
}

function Hero() {
  const go = useGo();
  const joinWaitlist = useWaitlist();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const skyY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, -190]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const jordan = people[0];
  const maya = people[1];

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 26, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease: EASE },
  });
  const pop = (delay: number) => ({
    initial: { opacity: 0, scale: 0.86, y: 30 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section ref={ref} className="lp-hero" id="top">
      <motion.div aria-hidden="true" className="lp-hero__sky" style={{ y: skyY }}>
        <Silk dim={0.9} />
        <span className="lp-hero__dots" />
        <span className="sm-grain" />
      </motion.div>

      <div className="lp-wrap lp-hero__copy">
        <motion.p className="lp-chip" {...rise(0.05)}>
          <Glass name="assistant" size={16} />
          An assistant that asks before it acts
        </motion.p>
        <Words now as="h1" className="lp-h1" delay={0.15} text={"One memory for\neveryone you know"} />
        <motion.p className="lp-lede" {...rise(0.55)}>
          SlickMemory reads the apps you already use, remembers who said what and what you promised, and drafts the
          next step. Nothing goes out until you approve it.
        </motion.p>
        <motion.div className="lp-hero__cta" {...rise(0.7)}>
          <Press className="sm-btn sm-btn--primary" onPress={joinWaitlist}>
            Join the waitlist
          </Press>
          <Press className="sm-btn sm-btn--dark" onPress={() => go("how")}>
            See how it works
          </Press>
        </motion.div>
        <motion.p className="lp-hero__note" {...rise(0.8)}>
          Free to start. iPhone and Android.
        </motion.p>
      </div>

      <div aria-hidden="true" className="lp-stage">
        <svg className="lp-stage__rings" fill="none" viewBox="0 0 1200 640">
          <ellipse cx="600" cy="330" rx="560" ry="150" stroke="rgb(255 255 255 / 0.13)" transform="rotate(-7 600 330)" />
          <ellipse cx="600" cy="330" rx="400" ry="100" stroke="rgb(255 255 255 / 0.2)" strokeDasharray="2 7" strokeLinecap="round" transform="rotate(-7 600 330)" />
        </svg>
        <span className="lp-stage__halo" />

        <motion.div className="lp-stage__phone" style={{ y: phoneY }}>
          <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 140 }} transition={{ duration: 1.3, delay: 0.45, ease: EASE }}>
            <Device className="lp-phone--hero">
              <HomeD />
            </Device>
          </motion.div>
        </motion.div>

        <span className="lp-horizon" />

        <motion.div className="lp-float lp-float--a" style={{ y: nearY }}>
          <motion.div {...pop(1.0)}>
            <div className="lp-float__card sm-glass lp-drift">
              <div className="lp-float__row">
                <Disc initials={jordan.initials} name={jordan.name} photo={jordan.photo} size={42} tone={jordan.tone} />
                <span className="lp-row__text">
                  <b>
                    {jordan.name} <Tag kind="promise" />
                  </b>
                  <span>{jordan.reason}</span>
                </span>
              </div>
              <p className="lp-float__src">
                <Logo color="brand" icon={siWhatsapp} size={12} /> From WhatsApp, Tuesday
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="lp-float lp-float--b" style={{ y: farY }}>
          <motion.div {...pop(1.15)}>
            <div className="lp-float__card sm-glass lp-drift" style={{ animationDelay: "-2s" }}>
              <p className="lp-float__top">
                <Glass name="mail" size={18} /> Draft to {draft.to}
              </p>
              <p className="lp-float__quote">Hi, I'd like to renew the lease for another 12 months at the current rate.</p>
              <div className="lp-draft__btns">
                <span className="lp-mini lp-mini--primary">Approve</span>
                <span className="lp-mini">Edit</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="lp-float lp-float--c" style={{ y: farY }}>
          <motion.div {...pop(1.3)}>
            <div className="lp-drift" style={{ animationDelay: "-4s" }}>
              <AskCard />
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="lp-float lp-float--d" style={{ y: nearY }}>
          <motion.div {...pop(1.45)}>
            <div className="lp-float__card sm-glass lp-drift" style={{ animationDelay: "-1s" }}>
              <div className="lp-float__row">
                <Disc initials={maya.initials} name={maya.name} photo={maya.photo} size={42} tone={maya.tone} />
                <span className="lp-row__text">
                  <b>
                    {maya.name} <Tag kind="date" />
                  </b>
                  <span>Birthday in 9 days</span>
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---- The strip of app logos under the hero ---- */

function AppsStrip() {
  return (
    <section className="lp-strip">
      <Reveal>
        <p>Works with the apps you already use</p>
      </Reveal>
      <div aria-hidden="true" className="lp-marquee">
        <div className="lp-marquee__track">
          {[...APPS, ...APPS].map((app, i) => (
            <span key={`${app.name}-${i}`} className="lp-marquee__cell">
              <Logo icon={app.icon} size={20} />
              {app.name}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">{APPS.map((a) => a.name).join(", ")}</p>
    </section>
  );
}

export function Landing() {
  const lenis = useLenis();
  const { hash } = useLocation();

  const go = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(id === "top" ? 0 : el, { offset: -72, duration: 1.4 });
    else el.scrollIntoView({ block: "start" });
  }, []);

  useEffect(() => {
    document.title = "SlickMemory: one memory for everyone you know";
  }, []);

  // Arriving from another page with a section in the address (for example /#pricing): go there.
  useEffect(() => {
    const id = hash.slice(1);
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis.current) lenis.current.scrollTo(el, { offset: -72, immediate: true });
      else el.scrollIntoView({ block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <GoContext.Provider value={go}>
        <div className="sm lp">
          <WaitlistProvider>
          <Nav />
          <main>
            <Hero />
            <AppsStrip />
            <Steps />
            <Bento />
            <Showcase />
            <Compare />
            <Integrations />
            <Pricing />
            <Promises />
            <Faq />
            <Download />
          </main>
          <Footer />
          </WaitlistProvider>
        </div>
      </GoContext.Provider>
    </MotionConfig>
  );
}
