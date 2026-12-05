import "@fontsource-variable/manrope/index.css";
import "lenis/dist/lenis.css";

import { useCallback, useEffect, useRef, useState } from "react";

import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { useLocation } from "react-router";

import { Silk } from "../screens/auth/art.tsx";
import "../screens/auth/auth.css";
import { LogoMark, Wordmark } from "../screens/auth/parts.tsx";
import "../screens/home/home.css";
import { HomeBrief } from "../screens/home/HomeBrief.tsx";
import { Glass } from "../screens/home/icons.tsx";
import { Press } from "../screens/home/parts.tsx";
import { Bento } from "./Bento.tsx";
import { APPS, Logo } from "./brands.tsx";
import { Download, Footer, Pricing } from "./Close.tsx";
import { Device } from "./Device.tsx";
import { EASE, GoContext, Reveal, Words, useGo, useLenis, usePhase, useTyped } from "./fx.tsx";
import "./landing.css";
import { Control, Packs, Promises } from "./More.tsx";
import { Showcase } from "./Showcase.tsx";
import { Steps } from "./Steps.tsx";
import { GetSlick } from "./Waitlist.tsx";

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
  ["packs", "Packs"],
  ["pricing", "Pricing"],
  ["privacy", "Privacy"],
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
          Get the app
        </Press>
      </div>
    </header>
  );
}

/* ---- Hero ---- */

const QUESTIONS = ["Plan Mom's 60th under $500", "Why did my electric bill go up?", "Find a time for the dentist"];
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
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const skyY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, -190]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, -110]);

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
          Your personal secretary
        </motion.p>
        <Words now as="h1" className="lp-h1" delay={0.15} text={"Ask for anything.\nSlick gets it ready."} />
        <motion.p className="lp-lede" {...rise(0.55)}>
          Slick remembers your life and does the legwork across your apps. Nothing goes out, gets paid or gets booked
          until you say yes.
        </motion.p>
        <motion.div className="lp-hero__get" {...rise(0.7)}>
          <GetSlick />
        </motion.div>
        <motion.p className="lp-hero__note" {...rise(0.8)}>
          Free to start. Your memory stays on your phone, and we never sell it.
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
              <HomeBrief />
            </Device>
          </motion.div>
        </motion.div>

        <span className="lp-horizon" />

        <motion.div className="lp-float lp-float--a" style={{ y: nearY }}>
          <motion.div {...pop(1.0)}>
            <div className="lp-float__card sm-glass lp-drift">
              <div className="lp-float__row">
                <span className="lp-float__icon">
                  <Glass name="money" size={22} />
                </span>
                <span className="lp-row__text">
                  <b>Pay rent, $1,200</b>
                  <span>Due Friday · Chase ••4471</span>
                </span>
              </div>
              <div className="lp-draft__btns">
                <span className="lp-mini lp-mini--primary">Approve</span>
                <span className="lp-mini">Not yet</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="lp-float lp-float--b" style={{ y: farY }}>
          <motion.div {...pop(1.15)}>
            <div className="lp-float__card sm-glass lp-drift" style={{ animationDelay: "-2s" }}>
              <p className="lp-float__top">
                <Glass name="mail" size={18} /> Reply draft · JT
              </p>
              <p className="lp-float__quote">Hey JT, deck attached. Happy to walk through it Friday.</p>
              <div className="lp-draft__btns">
                <span className="lp-mini lp-mini--primary">Send</span>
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
                <span className="lp-float__icon">
                  <Glass name="phone" size={22} />
                </span>
                <span className="lp-row__text">
                  <b>Blocked a spam call</b>
                  <span>+1 415 •• 0192 · just now</span>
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
        <p>Works across the apps you already use</p>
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
    document.title = "SlickMemory: your personal secretary";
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
          <Nav />
          <main>
            <Hero />
            <AppsStrip />
            <Steps />
            <Bento />
            <Showcase />
            <Control />
            <Packs />
            <Pricing />
            <Promises />
            <Download />
          </main>
          <Footer />
        </div>
      </GoContext.Provider>
    </MotionConfig>
  );
}
