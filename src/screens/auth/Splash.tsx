import { useEffect } from "react";

import "@fontsource-variable/manrope/index.css";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import "../home/home.css";
import { Planet, Silk } from "./art.tsx";
import "./auth.css";
import { LogoMark, Wordmark } from "./parts.tsx";

/**
 * Splash. The first thing anyone sees: the mark over marbled blue silk, with a
 * grainy planet rising from below. Shown only while the app loads.
 */
export function Splash() {
  const nav = useBoardNav();

  // Opened full screen, it behaves like the real thing and moves on by itself.
  useEffect(() => {
    if (!nav.live) return;
    const timer = window.setTimeout(() => nav.go("welcome"), 2600);
    return () => window.clearTimeout(timer);
  }, [nav]);

  return (
    <PhoneFrame
      backdrop={
        <>
          <Silk dim={0.9} />
          <div className="onb-vignette" />
          <Planet horizon size={760} style={{ left: -185, bottom: -480 }} />
          <div className="sm-grain" />
        </>
      }
      className="sm onb"
    >
      <div className="flex flex-1 flex-col items-center px-8 pb-10">
        <div className="flex flex-1 flex-col items-center justify-center gap-6 pb-24">
          <LogoMark size={92} />
          <div className="flex flex-col items-center gap-2">
            <Wordmark size={34} />
            <p className="text-[15px] font-medium text-white/80">Everyone you know, remembered.</p>
          </div>
        </div>
        <div aria-label="Loading" className="onb-load" role="progressbar">
          <span />
        </div>
      </div>
    </PhoneFrame>
  );
}
