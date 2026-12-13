import type { CSSProperties, ReactNode } from "react";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import Lenis from "lenis";
import { motion } from "motion/react";

/**
 * Motion helpers for the landing page.
 *
 * Everything here reveals content that is already in the page: if a visitor
 * prefers reduced motion, <MotionConfig reducedMotion="user"> in Landing.tsx
 * turns the movement off and the content simply appears.
 */

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Smooth-scrolls to a section by its id. Landing.tsx supplies the real one. */
export const GoContext = createContext<(id: string) => void>(() => {});
export const useGo = () => useContext(GoContext);

/**
 * Smooth, weighted scrolling for a whole page. Left off for people who ask
 * for reduced motion. Returns the scroller so a page can jump to a section.
 */
export function useLenis() {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    lenis.current = instance;
    let frame = requestAnimationFrame(function loop(time) {
      instance.raf(time);
      frame = requestAnimationFrame(loop);
    });
    // Dragging the browser's own scrollbar while a wheel glide is still easing
    // makes the two fight, which shows as a jitter. So the glide lets go for as
    // long as the scrollbar is held, and picks up from wherever the page ends up.
    const onDown = (e: PointerEvent) => {
      const onScrollbar = e.clientX >= document.documentElement.clientWidth;
      if (onScrollbar) instance.stop();
    };
    const onUp = () => {
      if (instance.isStopped) instance.start();
    };
    window.addEventListener("pointerdown", onDown, true);
    window.addEventListener("pointerup", onUp, true);
    window.addEventListener("blur", onUp);
    return () => {
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("pointerup", onUp, true);
      window.removeEventListener("blur", onUp);
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  return lenis;
}

const VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;

/** Fades a block up out of a soft blur the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      style={style}
      transition={{ duration: 0.9, delay, ease: EASE }}
      viewport={VIEW}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    >
      {children}
    </motion.div>
  );
}

const word = {
  hide: { opacity: 0, y: "0.45em", filter: "blur(12px)" },
  show: { opacity: 1, y: "0em", filter: "blur(0px)", transition: { duration: 0.85, ease: EASE } },
};

/**
 * A headline that arrives one word at a time. Use "\n" for a line break.
 * `now` plays it on load (the first screen); otherwise it waits to be scrolled to.
 */
export function Words({
  text,
  as = "h2",
  className,
  delay = 0,
  now = false,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
  now?: boolean;
}) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const lines = text.split("\n");
  const trigger = now ? { animate: "show" } : { whileInView: "show", viewport: VIEW };

  return (
    <Tag
      aria-label={text.replace("\n", " ")}
      className={className}
      initial="hide"
      variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      {...trigger}
    >
      {lines.map((line, li) => (
        <span key={line} aria-hidden="true" className="lp-line">
          {line.split(" ").map((w, wi) => (
            <span key={`${w}-${wi}`}>
              <motion.span className="lp-word" variants={word}>
                {w}
              </motion.span>
              {wi < line.split(" ").length - 1 ? " " : null}
            </span>
          ))}
          {li < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Steps through a list of phases, each lasting its own number of milliseconds,
 * and loops. Pauses while `active` is false (the demo is off screen).
 * Pass a list that never changes (a module constant).
 */
export function usePhase(durations: readonly number[], active: boolean) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => setI((v) => (v + 1) % durations.length), durations[i]);
    return () => clearTimeout(timer);
  }, [i, active, durations]);

  return i;
}

/** Types `text` out one letter at a time while `run` is true. */
export function useTyped(text: string, run: boolean, speed = 32) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) return;
    let count = 0;
    setN(0);
    const timer = setInterval(() => {
      count += 1;
      setN(count);
      if (count >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, run, speed]);

  return run ? text.slice(0, n) : "";
}
