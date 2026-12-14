import { useRef, useState } from "react";

import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import { Link } from "react-router";
import { siInstagram, siTiktok, siX, siYoutube } from "simple-icons";

import { Auth } from "../screens/auth/Auth.tsx";
import { LogoMark, Wordmark } from "../screens/auth/parts.tsx";
import { Welcome } from "../screens/auth/Welcome.tsx";
import { Home } from "../screens/home/Home.tsx";
import { Glass, type GlassName } from "../screens/home/icons.tsx";
import { Press } from "../screens/home/parts.tsx";
import { Logo, StoreBadge } from "./brands.tsx";
import { Device } from "./Device.tsx";
import { EASE, Reveal, Words, useGo } from "./fx.tsx";
import { GetSlick } from "./Waitlist.tsx";

/* ---- Pricing ---- */

/** Sample plans and prices. Nothing here is decided: replace before launch. */
const PLANS: {
  name: string;
  icon: GlassName;
  monthly: number;
  yearly: number;
  unit: string;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
  /** Not available yet: shown, but it cannot be chosen. */
  later?: boolean;
}[] = [
  {
    name: "Free",
    icon: "people",
    monthly: 0,
    yearly: 0,
    unit: "forever",
    blurb: "Hire Slick for your own life, at your own pace.",
    features: ["Memory from 3 apps", "Home with approvals and reminders", "Chat with Slick", "A starter set of packs"],
    cta: "Get Slick free",
  },
  {
    name: "Pro",
    icon: "assistant",
    monthly: 10,
    yearly: 8,
    unit: "per month",
    blurb: "For a full life with a lot to keep moving.",
    features: ["Unlimited apps and memory", "Talk to Slick out loud", "All 62 packs", "Bank-connected bills and subscriptions"],
    cta: "Get Pro",
    featured: true,
  },
];

const FAIR: { icon: GlassName; title: string; text: string }[] = [
  {
    icon: "assistant",
    title: "Your choice of AI",
    text: "Slick works with several AI models, and you pick the one it uses. Choose by your preferences, your budget and the laws where you live.",
  },
  {
    icon: "earth",
    title: "A fair price where you live",
    text: "Pricing is set by region, so Pro costs what makes sense in your country.",
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const go = useGo();

  return (
    <section className="lp-section" id="pricing">
      <div className="lp-wrap">
        <header className="lp-head">
          <Words className="lp-h2" text={"Simple plans.\nStart free."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">Begin for nothing. Upgrade when you want every app, voice and every pack.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div aria-label="Billing" className="sm-switch lp-bill" data-value={yearly ? "work" : "personal"} role="group">
              <span aria-hidden="true" className="sm-switch__thumb" />
              <button aria-pressed={!yearly} className="lp-space__opt" data-on={!yearly || undefined} type="button" onClick={() => setYearly(false)}>
                Monthly
              </button>
              <button aria-pressed={yearly} className="lp-space__opt" data-on={yearly || undefined} type="button" onClick={() => setYearly(true)}>
                Yearly <em>save 20%</em>
              </button>
            </div>
          </Reveal>
        </header>
        <div className="lp-plans">
          {PLANS.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <Reveal key={plan.name} className="lp-plan" delay={i * 0.1}>
                <div className="lp-plan__inner" data-featured={plan.featured || undefined} data-later={plan.later || undefined}>
                  <div className="lp-plan__top">
                    <span className="lp-plan__icon">
                      <Glass name={plan.icon} size={24} tone={plan.featured ? "mono" : "brand"} />
                    </span>
                    <h3>{plan.name}</h3>
                    {plan.featured ? <em className="lp-plan__flag">Recommended</em> : null}
                    {plan.later ? <em className="lp-plan__flag lp-plan__flag--quiet">Later</em> : null}
                  </div>
                  <p className="lp-plan__price">
                    <span className="lp-plan__num">
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.b
                          key={price}
                          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                          exit={{ y: -18, opacity: 0, filter: "blur(6px)" }}
                          initial={{ y: 18, opacity: 0, filter: "blur(6px)" }}
                          transition={{ duration: 0.45, ease: EASE }}
                        >
                          ${price}
                        </motion.b>
                      </AnimatePresence>
                    </span>
                    <small>{plan.unit}</small>
                  </p>
                  <p className="lp-plan__blurb">{plan.blurb}</p>
                  <Press
                    className={`sm-btn ${plan.featured ? "sm-btn--primary" : "sm-btn--dark"} lp-plan__cta`}
                    isDisabled={plan.later}
                    onPress={() => go("download")}
                  >
                    {plan.cta}
                  </Press>
                  <ul>
                    {plan.features.map((f) => (
                      <li key={f}>
                        <i>
                          <Check className="size-3" strokeWidth={3.4} />
                        </i>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
        {/* Two things that hold on either plan: you choose the AI, and the price fits where you live. */}
        <div className="lp-fair">
          {FAIR.map((f, i) => (
            <Reveal key={f.title} className="lp-flat lp-vow" delay={0.1 + i * 0.1}>
              <span className="lp-vow__icon">
                <Glass name={f.icon} size={24} />
              </span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Questions ---- */

const FAQ = [
  {
    q: "Who can see my memory?",
    a: "Only you. It is encrypted, never sold and never used to train AI.",
  },
  {
    q: "How much does it cost?",
    a: "Free to start. Pro adds unlimited apps, voice and every pack.",
  },
  {
    q: "Which apps does it work with?",
    a: "Gmail, Outlook, WhatsApp, Calendar, Contacts and more, with new ones added often.",
  },
  {
    q: "iPhone or Android?",
    a: "Both, launching together.",
  },
  {
    q: "How do I delete my account?",
    a: "In the app: tap your profile picture, then Privacy & data. Or on our website, even after you uninstall.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="lp-section" id="faq">
      <div className="lp-wrap lp-faq">
        <div className="lp-faq__copy">
          <Words className="lp-h2" text={"Questions,\nanswered."} />
          <Reveal delay={0.15}>
            <p className="lp-lede">The short version: Slick remembers, gets things ready, and waits for your OK.</p>
          </Reveal>
        </div>
        <div className="lp-faq__list">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.05} y={18}>
                <div className="lp-q" data-open={isOpen || undefined}>
                  <button aria-controls={`lp-a-${i}`} aria-expanded={isOpen} type="button" onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{item.q}</span>
                    <i>
                      <ChevronDown className="size-4" strokeWidth={2.5} />
                    </i>
                  </button>
                  <motion.div
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    className="lp-q__a"
                    id={`lp-a-${i}`}
                    initial={false}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <p>{item.a}</p>
                  </motion.div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---- Download: the closing call, with three phones rising ---- */

export function Download() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const spread = useTransform(scrollYProgress, [0.35, 1], [0, 1]);
  const leftX = useTransform(spread, [0, 1], ["34%", "0%"]);
  const rightX = useTransform(spread, [0, 1], ["-34%", "0%"]);
  const leftR = useTransform(spread, [0, 1], [0, -9]);
  const rightR = useTransform(spread, [0, 1], [0, 9]);
  const sideY = useTransform(spread, [0, 1], [40, 0]);
  const midY = useTransform(spread, [0, 1], [110, 0]);
  // Slick only performs while the headline is on screen.
  const hire = useRef<HTMLHeadingElement>(null);
  const live = useInView(hire, { amount: 0.6 });

  return (
    <section ref={ref} className="lp-download" id="download">
      <span aria-hidden="true" className="lp-download__glow" />
      <div className="lp-wrap">
        <header className="lp-head">
          <Reveal>
            <h2 ref={hire} className="lp-h2 lp-hire" data-live={live || undefined}>
              <span className="lp-word">Hire</span> <LogoMark size={48} /> <span className="lp-word">Slick.</span>{" "}
              <span className="lp-word">It&apos;s</span> <span className="lp-word">free.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="lp-lede">Set up in two minutes. Slick starts learning from the apps you pick.</p>
          </Reveal>
          <Reveal className="lp-get" delay={0.25}>
            <GetSlick />
            <div className="lp-get__stores">
              <StoreBadge store="apple" />
              <StoreBadge store="google" />
              <p>Free to start. iPhone and Android.</p>
            </div>
          </Reveal>
        </header>
        <div className="lp-fan">
          <motion.div className="lp-fan__side" style={{ x: leftX, y: sideY, rotate: leftR }}>
            <Device className="lp-phone--side">
              <Welcome />
            </Device>
          </motion.div>
          <motion.div className="lp-fan__mid" style={{ y: midY }}>
            <Device className="lp-phone--mid">
              <Home />
            </Device>
          </motion.div>
          <motion.div className="lp-fan__side" style={{ x: rightX, y: sideY, rotate: rightR }}>
            <Device className="lp-phone--side">
              <Auth mode="signup" />
            </Device>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---- Footer ---- */

/** `to` scrolls to a section of the landing page; `path` opens another page. */
const COLUMNS: { title: string; links: { label: string; to?: string; path?: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", to: "how" },
      { label: "Features", to: "features" },
      { label: "Packs", to: "packs" },
      { label: "Pricing", to: "pricing" },
      { label: "Privacy", to: "privacy" },
    ],
  },
  {
    title: "Company",
    links: [{ label: "About" }, { label: "Blog" }, { label: "Careers" }, { label: "Contact" }],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms of Service", path: "/terms" },
      { label: "Security", path: "/security" },
    ],
  },
];

const SOCIALS = [
  { name: "X", icon: siX },
  { name: "Instagram", icon: siInstagram },
  { name: "YouTube", icon: siYoutube },
  { name: "TikTok", icon: siTiktok },
];

export function Footer() {
  const go = useGo();

  return (
    <footer className="lp-foot">
      <div className="lp-wrap">
        <div className="lp-foot__grid">
          <div className="lp-foot__brand">
            <span className="lp-brand">
              <LogoMark size={34} />
              <Wordmark size={19} />
            </span>
            <p>Your personal secretary. Remembers your life, does the legwork, asks before it acts.</p>
            <div className="lp-foot__social">
              {SOCIALS.map((s) => (
                <a key={s.name} aria-label={s.name} href="#top" onClick={(e) => e.preventDefault()}>
                  <Logo icon={s.icon} size={15} />
                </a>
              ))}
            </div>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((link) =>
                link.path ? (
                  <Link key={link.label} to={link.path}>
                    {link.label}
                  </Link>
                ) : (
                <a
                  key={link.label}
                  href={link.to ? `#${link.to}` : "#top"}
                  onClick={(e) => {
                    e.preventDefault();
                    if (link.to) go(link.to);
                  }}
                >
                  {link.label}
                </a>
                ),
              )}
            </nav>
          ))}
        </div>
        <div className="lp-foot__bar">
          <span>© 2026 SlickMem. All rights reserved.</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go("top");
            }}
          >
            Back to top
          </a>
        </div>
      </div>
      <Reveal className="lp-foot__word" y={60}>
        <span aria-hidden="true">SlickMem</span>
      </Reveal>
    </footer>
  );
}
