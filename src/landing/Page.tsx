import "@fontsource-variable/manrope/index.css";
import "lenis/dist/lenis.css";

import type { ReactNode } from "react";

import { useCallback, useEffect } from "react";

import { MotionConfig } from "motion/react";
import { useNavigate } from "react-router";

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
