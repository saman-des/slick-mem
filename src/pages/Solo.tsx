import { useEffect, useMemo, useState } from "react";

import { ChevronLeft, ChevronRight, CodeXml, List } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";

import { HotspotToggle, useHotspots } from "../board/hotspots.tsx";
import { BoardNavContext } from "../board/nav.tsx";
import { PhoneFrame } from "../components/PhoneFrame.tsx";
import { SAVED_READY } from "../data/ready.ts";
import { shownSections as sections } from "../data/visible.ts";

/** The phone, frame included, as the screens draw it. */
const FRAME = { w: 410, h: 864 };
const BAR = 52;

/** How much to shrink the phone so the whole screen fits the window. Never enlarges it. */
function useFit() {
  const measure = () => {
    const height = window.visualViewport?.height ?? window.innerHeight;
    return Math.min(1, (window.innerWidth - 8) / FRAME.w, (height - BAR - 12) / FRAME.h);
  };
  const [k, setK] = useState(measure);

  useEffect(() => {
    const update = () => setK(measure());
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, []);

  return k;
}

/**
 * One screen on its own: /studio/s/<screen id>.
 *
 * The screen is live here: its buttons move to the next screen, so a whole
 * flow can be clicked through like the real app. The bar on top goes back to
 * the list and steps to the previous or next screen. This is also how the
 * designs are viewed on a phone.
 */
export function Solo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const k = useFit();
  const all = useMemo(() => sections.flatMap((s) => s.screens), []);
  const index = all.findIndex((s) => s.id === id);
  const screen = all[index];
  const nav = useMemo(
    () => ({
      live: true,
      go: (target: string) => navigate(`/studio/s/${target}`),
      has: (target: string) => all.some((s) => s.id === target),
    }),
    [navigate, all],
  );
  const hot = useHotspots();

  useEffect(() => {
    document.title = screen ? `${screen.title} · SlickMem designs` : "SlickMem designs";
  }, [screen]);

  if (!screen) {
    return (
      <div className="p-10">
        <p className="text-sm">No screen called “{id}”.</p>
        <Link className="mt-3 inline-block text-sm font-medium text-accent hover:underline" to="/studio">
          Back to the board
        </Link>
      </div>
    );
  }

  const prev = all[index - 1];
  const next = all[index + 1];
  const step = "grid size-10 place-items-center rounded-full outline-none active:bg-default focus-visible:bg-default";

  return (
    <div className="flex min-h-dvh flex-col bg-black text-foreground">
      <header className="flex shrink-0 items-center gap-1 px-2" style={{ height: BAR }}>
        <Link aria-label="All screens" className={step} to="/studio">
          <List aria-hidden="true" className="size-5" />
        </Link>
        <p className="flex min-w-0 flex-1 items-center gap-2 px-1 text-sm font-medium">
          <span className="truncate">{screen.title}</span>
          <span className="flex-none font-normal text-muted">
            {index + 1} of {all.length}
          </span>
          {SAVED_READY.includes(screen.id) ? (
            <span className="flex flex-none items-center gap-1 rounded-md bg-success/15 px-1.5 py-0.5 text-[11px] font-medium leading-4 text-success">
              <CodeXml aria-hidden="true" className="size-3" />
              <span className="max-[480px]:hidden">Ready for dev</span>
            </span>
          ) : null}
        </p>
        <HotspotToggle on={hot.on} toggle={hot.toggle} />
        {prev ? (
          <Link aria-label={`Previous: ${prev.title}`} className={step} to={`/studio/s/${prev.id}`}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </Link>
        ) : (
          <span className="size-10" />
        )}
        {next ? (
          <Link aria-label={`Next: ${next.title}`} className={step} to={`/studio/s/${next.id}`}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </Link>
        ) : (
          <span className="size-10" />
        )}
      </header>

      <main className={`flex flex-1 items-start justify-center overflow-hidden pb-3 ${hot.className}`}>
        <div style={{ width: FRAME.w * k, height: FRAME.h * k }}>
          <div style={{ width: FRAME.w, height: FRAME.h, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            {/* The key gives each screen a fresh start, so typed text and toggles do not carry over. */}
            <BoardNavContext.Provider key={screen.id} value={nav}>
              {screen.element ?? <PhoneFrame />}
            </BoardNavContext.Provider>
          </div>
        </div>
      </main>
    </div>
  );
}
