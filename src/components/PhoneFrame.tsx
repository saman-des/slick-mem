import type { ReactNode } from "react";

import { BatteryFull, Signal, Wifi } from "lucide-react";

interface PhoneFrameProps {
  children?: ReactNode;
  /** Theme class for the screen, e.g. a version's colour and font tokens. */
  className?: string;
  /** Full-screen layer behind everything, including the status bar. Used for glows. */
  backdrop?: ReactNode;
  /** Floats above the content at the bottom, e.g. a floating tab bar. */
  floating?: ReactNode;
  /** Bottom navigation that takes its own space (not floating). */
  tabBar?: ReactNode;
  /**
   * When true, the frame disappears in a phone-sized window and the screen
   * fills it. The board always keeps the frame, so it leaves this off.
   */
  responsive?: boolean;
}

/**
 * The phone every screen is designed inside: 390 x 844, with a status bar,
 * safe areas and a home indicator. It is preview hardware only and is never
 * handed to developers.
 */
export function PhoneFrame({
  children,
  className = "",
  backdrop,
  floating,
  tabBar,
  responsive = false,
}: PhoneFrameProps) {
  return (
    <div className={responsive ? "device device--responsive" : "device"}>
      <div className={`device-screen bg-background text-foreground ${className}`}>
        {backdrop ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {backdrop}
          </div>
        ) : null}
        <StatusBar />
        <div
          className="device-scroll relative flex min-h-0 flex-1 flex-col"
          style={{ paddingBottom: tabBar || floating ? 0 : "var(--safe-bottom)" }}
        >
          {children}
        </div>
        {tabBar}
        {floating ? <div className="absolute inset-x-0 bottom-0 z-10">{floating}</div> : null}
        <div
          aria-hidden="true"
          className="device-chrome pointer-events-none absolute inset-x-0 bottom-2 z-20 flex justify-center"
        >
          <span className="h-[5px] w-[134px] rounded-full bg-white/85" />
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div
      aria-hidden="true"
      className="device-chrome relative z-10 flex shrink-0 items-center justify-between px-8 pt-1 text-white"
      style={{ height: "var(--safe-top)" }}
    >
      <span className="tabular text-[16px] font-semibold tracking-tight">9:41</span>
      <span className="absolute left-1/2 top-[11px] h-[34px] w-[120px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1.5">
        <Signal className="size-4" strokeWidth={2.5} />
        <Wifi className="size-4" strokeWidth={2.5} />
        <BatteryFull className="size-6" strokeWidth={2} />
      </span>
    </div>
  );
}
