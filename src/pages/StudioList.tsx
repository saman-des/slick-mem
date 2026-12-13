import { useEffect } from "react";

import { ChevronRight, CodeXml } from "lucide-react";
import { Link } from "react-router";

import { SAVED_READY } from "../data/ready.ts";
import { shownSections as sections } from "../data/visible.ts";

/**
 * The design board, for phones.
 *
 * The real board draws every screen at once on a pan-and-zoom canvas, which is
 * too heavy for a phone (it can crash the browser) and too small to read
 * anyway. On a phone, /studio shows this list instead: tap a screen to open
 * it on its own, where it can be clicked through like the real app.
 */
export function StudioList() {
  useEffect(() => {
    document.title = "SlickMem design board";
  }, []);

  let count = 0;

  return (
    <main className="min-h-dvh bg-background px-4 pb-10 pt-6 text-foreground">
      <h1 className="text-xl font-semibold tracking-tight">SlickMem designs</h1>
      <p className="mt-1 text-sm text-muted">
        Tap a screen to open it. Buttons inside a screen move through the flow. For the full board, open this page
        on a computer.
      </p>

      {sections.map((section) => (
        <section key={section.id} className="mt-7">
          <h2 className="flex items-baseline justify-between px-1 text-sm font-semibold">
            {section.title}
            <span className="text-xs font-normal text-muted">{section.screens.length}</span>
          </h2>
          <ul className="mt-2 overflow-hidden rounded-2xl border border-border bg-surface">
            {section.screens.map((screen) => {
              count += 1;
              return (
                <li key={screen.id} className="border-b border-border last:border-b-0">
                  <Link
                    className="flex min-h-12 items-center gap-3 px-4 py-2 text-[15px] outline-none active:bg-default focus-visible:bg-default"
                    to={`/studio/s/${screen.id}`}
                  >
                    <span className="tabular w-6 text-xs text-muted">{String(count).padStart(2, "0")}</span>
                    <span className="flex-1">{screen.title}</span>
                    {SAVED_READY.includes(screen.id) ? (
                      <CodeXml aria-label="Ready for dev" className="size-4 text-success" />
                    ) : null}
                    <ChevronRight aria-hidden="true" className="size-4 text-muted" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
