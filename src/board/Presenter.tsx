import { useEffect, useRef, useState } from "react";

import { Button } from "@heroui/react";
import { ChevronLeft, ChevronRight, Minimize } from "lucide-react";

import { PhoneFrame } from "../components/PhoneFrame.tsx";
import { PHONE, type PlacedScreen } from "./layout.ts";
import { HotspotToggle, useHotspots } from "./hotspots.tsx";
import { BoardNavContext } from "./nav.tsx";

interface PresenterProps {
  screens: PlacedScreen[];
  id: string;
  onNavigate: (id: string) => void;
  onClose: () => void;
}

const BAR_H = 56;

/** Full-screen view of one screen: the phone as large as fits, and usable like the real thing. */
export function Presenter({ screens, id, onNavigate, onClose }: PresenterProps) {
  const index = Math.max(0, screens.findIndex((s) => s.id === id));
  const screen = screens[index];
  const prev = screens[index - 1];
  const next = screens[index + 1];
  const closeRef = useRef<HTMLButtonElement>(null);
  const hot = useHotspots();
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Keyboard: Esc leaves, arrows step through screens. Focus returns to where it was on close.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => before?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && prev) onNavigate(prev.id);
      if (e.key === "ArrowRight" && next) onNavigate(next.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, onClose, onNavigate, prev]);

  const scale = Math.max(
    0.2,
    Math.min(1.6, (size.h - BAR_H - 32) / PHONE.h, (size.w - 32) / PHONE.w),
  );

  return (
    <div
      aria-label={`${screen.title}, full screen`}
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col bg-black"
      role="dialog"
    >
      <div className="flex shrink-0 items-center gap-2 px-3 sm:px-4" style={{ height: BAR_H }}>
        <p className="min-w-0 flex-1 truncate pl-1 text-sm font-medium">
          {screen.title}
          <span className="tabular ml-3 font-normal text-muted">
            {index + 1} of {screens.length}
          </span>
        </p>
        <HotspotToggle on={hot.on} toggle={hot.toggle} />
        <Button
          isIconOnly
          aria-label="Previous screen"
          isDisabled={!prev}
          size="sm"
          variant="ghost"
          onPress={() => prev && onNavigate(prev.id)}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          isIconOnly
          aria-label="Next screen"
          isDisabled={!next}
          size="sm"
          variant="ghost"
          onPress={() => next && onNavigate(next.id)}
        >
          <ChevronRight className="size-4" />
        </Button>
        <Button ref={closeRef} size="sm" variant="tertiary" onPress={onClose}>
          <Minimize className="size-4" />
          Exit full screen
        </Button>
      </div>

      <div className={`flex min-h-0 flex-1 items-center justify-center pb-4 ${hot.className}`}>
        <div style={{ width: PHONE.w * scale, height: PHONE.h * scale }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0", width: PHONE.w }}>
            <BoardNavContext.Provider
              value={{
                live: true,
                go: (target) => screens.some((s) => s.id === target) && onNavigate(target),
                has: (target) => screens.some((s) => s.id === target),
              }}
            >
              <div key={screen.id}>{screen.element ?? <PhoneFrame />}</div>
            </BoardNavContext.Provider>
          </div>
        </div>
      </div>
    </div>
  );
}
