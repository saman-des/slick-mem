import { useState } from "react";

import { MousePointerClick } from "lucide-react";

const KEY = "sm-show-interactions";

/**
 * "Show interactions": while on, everything that can be pressed on the screen
 * flashes every couple of seconds, like hotspots in a Figma prototype.
 * The choice is remembered between visits.
 */
export function useHotspots() {
  const [on, setOn] = useState(() => localStorage.getItem(KEY) === "1");
  const toggle = () =>
    setOn((was) => {
      localStorage.setItem(KEY, was ? "0" : "1");
      return !was;
    });
  return { on, toggle, className: on ? "show-hot" : "" };
}

export function HotspotToggle({ on, toggle }: { on: boolean; toggle: () => void }) {
  return (
    <button
      aria-pressed={on}
      className={`mr-1 flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-white ${on ? "bg-[#2c68ff] text-white" : "bg-white/10 text-white/80"}`}
      type="button"
      onClick={toggle}
    >
      <MousePointerClick aria-hidden="true" className="size-4" />
      <span className="max-[420px]:hidden">Show interactions</span>
    </button>
  );
}
