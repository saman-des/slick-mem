import "@fontsource-variable/manrope/index.css";
import "lenis/dist/lenis.css";

import type { ReactNode } from "react";

import { useCallback, useEffect } from "react";

import { MotionConfig } from "motion/react";
import { useNavigate, useSearchParams } from "react-router";

import "../screens/auth/auth.css";
import "../screens/home/home.css";
import { Footer } from "./Close.tsx";
import { GoContext, useLenis } from "./fx.tsx";
import { Nav } from "./Landing.tsx";
import "./landing.css";
import "./pages.css";

/**
 * The frame every extra website page shares (Waitlist, About): the landing
 * page's top bar and footer, smooth scrolling, and the tab title.
 * The top bar's links belong to the landing page, so from here they go back to it.
 */
export function Page({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  const navigate = useNavigate();
  useLenis();

  const go = useCallback((id: string) => navigate(id === "top" ? "/" : `/#${id}`), [navigate]);

  useEffect(() => {
    document.title = title;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <MotionConfig reducedMotion="user">
      <GoContext.Provider value={go}>
        <div className={`sm lp ${className}`}>
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
      </GoContext.Provider>
    </MotionConfig>
  );
}

/**
 * TEMPORARY, for choosing a design: which of the versions of a page is showing.
 * It is kept in the address (?v=2) so a version can be shared as a link.
 * Remove this and <Pick /> once one version is chosen.
 */
export function useVersion(count: number) {
  const [params, setParams] = useSearchParams();
  const asked = Number(params.get("v")) || 1;
  const version = Math.min(count, Math.max(1, Math.round(asked)));
  const setVersion = (n: number) => {
    setParams({ v: String(n) }, { replace: true });
    window.scrollTo(0, 0);
  };
  return [version, setVersion] as const;
}

/** TEMPORARY: the floating switch between versions of a page. */
export function Pick({ names, value, onChange }: { names: string[]; value: number; onChange: (n: number) => void }) {
  return (
    <div aria-label="Design version" className="pg-pick" role="group">
      <span>{names[value - 1]}</span>
      {names.map((name, i) => (
        <button
          key={name}
          aria-label={`Version ${i + 1}: ${name}`}
          aria-pressed={value === i + 1}
          type="button"
          onClick={() => onChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
