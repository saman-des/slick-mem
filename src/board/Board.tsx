import { Fragment, memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { Button, Separator } from "@heroui/react";
import { ChevronDown, ChevronRight, CodeXml, Eye, EyeOff, Globe, Maximize, Minus, PanelLeftClose, PanelLeftOpen, Plus, Scan, SwatchBook } from "lucide-react";
import { Link } from "react-router";

import { PhoneFrame } from "../components/PhoneFrame.tsx";
import { links } from "../data/board.tsx";
import { CAN_MARK, SAVED_READY, saveReady } from "../data/ready.ts";
import { CAN_HIDE, SAVED_HIDDEN, saveHidden, shownSections as sections } from "../data/visible.ts";
import { Presenter } from "./Presenter.tsx";
import { type BoardLayout, LABEL_H, PHONE, type Rect, computeLayout } from "./layout.ts";
import { useViewport } from "./useViewport.ts";

const PANEL_W = 248;
const PANEL_INSET = PANEL_W + 24;
const TOOLBAR_INSET = 76;

/**
 * The board: every section and screen on one canvas you can pan and zoom,
 * with arrows showing how they connect.
 */
export function Board() {
  useEffect(() => {
    document.title = "SlickMem design board";
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  // Screens hidden from the board, and sections folded shut in the panel. Both are remembered.
  // The hidden list is kept in the project (see data/visible.ts); on the hosted site those
  // screens are already gone, so there is nothing left to hide.
  const [hidden, setHidden] = useState(() => new Set(CAN_HIDE ? SAVED_HIDDEN : []));

  // One-time move: a hidden list this browser saved the old way is copied into the project.
  useEffect(() => {
    if (!CAN_HIDE) return;
    const old = loadIds(HIDDEN_KEY);
    if (old.size === 0) return;
    const merged = new Set([...SAVED_HIDDEN, ...old]);
    setHidden(merged);
    saveHidden(merged);
    try {
      localStorage.removeItem(HIDDEN_KEY);
    } catch {
      // Nothing to clean up if storage is unavailable.
    }
  }, []);
  const [folded, setFolded] = useState(() => loadIds(FOLDED_KEY));
  // Screens marked Ready for dev, and whether the panel lists only those.
  const [ready, setReady] = useState(() => new Set(SAVED_READY));
  const [onlyReady, setOnlyReady] = useState(false);

  // The board lays out only what is visible, so hiding a screen closes the gap it leaves.
  const layout = useMemo(() => {
    const visible = sections
      .filter((section) => !hidden.has(section.id))
      .map((section) => ({ ...section, screens: section.screens.filter((s) => !hidden.has(s.id)) }))
      .filter((section) => section.screens.length > 0);
    return computeLayout(visible, links);
  }, [hidden]);

  const [zoom, setZoom] = useState(100);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [presentingId, setPresentingId] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(() => window.innerWidth >= 768);

  const present = useCallback((id: string) => {
    // Ask the browser for real full screen too. If it says no, the view still fills the window.
    document.documentElement.requestFullscreen?.().catch(() => {});
    setSelectedId(id);
    setPresentingId(id);
  }, []);

  const closePresenter = useCallback(() => {
    setPresentingId(null);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }, []);

  /** Space the side panel and toolbar take, so framed content is never hidden under them. */
  const insets = useCallback(() => {
    const panelCovers = window.innerWidth < 768;
    if (panelCovers) setPanelOpen(false);
    return { left: panelOpen && !panelCovers ? PANEL_INSET : 0, bottom: TOOLBAR_INSET };
  }, [panelOpen]);

  const { view, interacted, zoomBy, zoomTo, fitRect, restore } = useViewport({
    container: containerRef,
    world: worldRef,
    onZoom: (k) => setZoom(Math.round(k * 100)),
    onTap: (target, count) => {
      const screenId = target.closest("[data-screen-id]")?.getAttribute("data-screen-id");
      if (screenId) {
        setSelectedId(screenId);
        if (count === 2) present(screenId);
        return;
      }
      const sectionId = target.closest("[data-section-id]")?.getAttribute("data-section-id");
      if (sectionId) {
        jumpToSection(sectionId);
        return;
      }
      setSelectedId(null);
    },
  });

  const fitAll = useCallback(
    (animate = true) => fitRect(layout.bounds, { insets: insets(), animate }),
    [fitRect, insets, layout.bounds],
  );

  const jumpToSection = (id: string) => {
    const section = layout.sections.find((s) => s.id === id);
    if (!section) return;
    const { x, y, w, h } = section.rect;
    fitRect({ x: x - 24, y: y - 64, w: w + 48, h: h + 88 }, { insets: insets() });
  };

  const jumpToScreen = (id: string) => {
    const screen = layout.screens.find((s) => s.id === id);
    if (!screen) return;
    setSelectedId(id);
    fitRect(withLabel(screen.rect, 28), { insets: insets() });
  };

  const toggleHidden = (id: string) => {
    setHidden((current) => {
      const next = toggled(current, id);
      saveHidden(next);
      return next;
    });
    if (selectedId === id) setSelectedId(null);
  };

  /** Marks screens ready, or takes the mark off. A group is marked when any of it is still unmarked. */
  const markReady = (ids: string[]) => {
    setReady((current) => {
      const next = new Set(current);
      const on = ids.some((id) => !next.has(id));
      for (const id of ids) {
        if (on) next.add(id);
        else next.delete(id);
      }
      saveReady(next);
      return next;
    });
  };

  const toggleFolded = (id: string) => {
    setFolded((current) => {
      const next = toggled(current, id);
      saveIds(FOLDED_KEY, next);
      return next;
    });
  };

  /** The selected screen, or failing that the one nearest the middle of the view. */
  const currentScreenId = useCallback(() => {
    if (selectedId) return selectedId;
    const el = containerRef.current;
    if (!el || layout.screens.length === 0) return null;
    const box = el.getBoundingClientRect();
    const v = view.current;
    const cx = (box.width / 2 - v.x) / v.k;
    const cy = (box.height / 2 - v.y) / v.k;
    let best = layout.screens[0];
    let bestDistance = Number.POSITIVE_INFINITY;
    for (const screen of layout.screens) {
      const d = Math.hypot(screen.rect.x + screen.rect.w / 2 - cx, screen.rect.y + screen.rect.h / 2 - cy);
      if (d < bestDistance) {
        best = screen;
        bestDistance = d;
      }
    }
    return best.id;
  }, [layout.screens, selectedId, view]);

  const presentCurrent = useCallback(() => {
    const id = currentScreenId();
    if (id) present(id);
  }, [currentScreenId, present]);

  // First framing waits until the canvas has a real size (the window can start out tiny),
  // then follows window resizes until the user moves the board themselves.
  const framed = useRef(false);
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const boardInView = () => {
      const box = el.getBoundingClientRect();
      const v = view.current;
      const b = layout.bounds;
      const left = v.x + b.x * v.k;
      const top = v.y + b.y * v.k;
      return left < box.width && top < box.height && left + b.w * v.k > 0 && top + b.h * v.k > 0;
    };

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width < 200 || height < 200) return;
      const wide = width >= 768;
      const frame = () =>
        fitRect(layout.bounds, {
          insets: { left: wide ? PANEL_INSET : 0, bottom: TOOLBAR_INSET },
          animate: false,
        });

      if (!framed.current) {
        framed.current = true;
        setPanelOpen(wide);
        if (!restore() || !boardInView()) frame();
      } else if (!interacted.current) {
        setPanelOpen(wide);
        frame();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
    // Set up once; everything it reads is stable or a ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Leaving browser full screen (for example with Esc) also leaves the full-screen view.
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setPresentingId(null);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (presentingId) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return;
      const mod = e.ctrlKey || e.metaKey;

      if (e.code === "Digit1" && e.shiftKey) fitAll();
      else if (e.code === "Digit2" && e.shiftKey && selectedId) jumpToScreen(selectedId);
      else if (e.code === "Digit0" && (e.shiftKey || mod)) zoomTo(1);
      else if (e.key === "+" || e.key === "=") zoomBy(1.25, undefined, true);
      else if (e.key === "-" || e.key === "_") zoomBy(0.8, undefined, true);
      else if (e.key.toLowerCase() === "f" && !mod) presentCurrent();
      else if (e.key === "Escape") setSelectedId(null);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const screenTotal = sections.reduce((n, s) => n + s.screens.length, 0);
  const readyTotal = sections.reduce((n, s) => n + s.screens.filter((x) => ready.has(x.id)).length, 0);
  const selectedSectionId = layout.screens.find((s) => s.id === selectedId)?.sectionId ?? null;

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div ref={containerRef} className="board-canvas">
        <div ref={worldRef} className="board-world">
          <World layout={layout} ready={ready} selectedId={selectedId} selectedSectionId={selectedSectionId} />
        </div>
      </div>

      {panelOpen ? (
        <aside
          aria-label="Sections"
          className="absolute bottom-3 left-3 top-3 z-10 flex flex-col rounded-2xl border border-border bg-surface shadow-[0_12px_32px_-12px_rgb(0_0_0/0.7)]"
          style={{ width: PANEL_W }}
        >
          <div className="flex items-center gap-2 py-2 pl-4 pr-2">
            <h1 className="flex-1 text-sm font-semibold">SlickMem</h1>
            <Button isIconOnly aria-label="Hide sections panel" size="sm" variant="ghost" onPress={() => setPanelOpen(false)}>
              <PanelLeftClose className="size-4" />
            </Button>
          </div>
          <Separator />

          {/* How much of the app is ready to build, and a switch to list only that. */}
          <button
            aria-pressed={onlyReady}
            className="group/ready mx-2 mt-2 flex flex-col gap-2 rounded-xl border border-border px-3 py-2.5 text-left outline-none transition-colors hover:bg-default focus-visible:bg-default aria-pressed:border-success/40 aria-pressed:bg-success/10"
            type="button"
            onClick={() => setOnlyReady((v) => !v)}
          >
            <span className="flex items-center gap-2 text-[13px] font-medium">
              <CodeXml aria-hidden="true" className="size-3.5 text-success" />
              <span className="flex-1">Ready for dev</span>
              <span className="tabular text-xs font-normal text-muted">
                {readyTotal} of {screenTotal}
              </span>
            </span>
            <span aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-foreground/10">
              <span className="block h-full rounded-full bg-success" style={{ width: `${(readyTotal / Math.max(1, screenTotal)) * 100}%` }} />
            </span>
            <span className="text-[11px] text-muted">{onlyReady ? "Showing ready screens only" : "Click to show only these"}</span>
          </button>

          <nav aria-label="Jump to" className="device-scroll min-h-0 flex-1 px-2 py-3">
            {onlyReady && readyTotal === 0 ? (
              <p className="px-3 py-2 text-[13px] text-muted">Nothing is marked ready yet.</p>
            ) : null}
            {sections.map((section) => {
              const open = !folded.has(section.id);
              const sectionHidden = hidden.has(section.id);
              const shown = sectionHidden ? 0 : section.screens.filter((s) => !hidden.has(s.id)).length;
              const SectionEye = sectionHidden ? EyeOff : Eye;
              const Caret = open ? ChevronDown : ChevronRight;
              const sectionIds = section.screens.map((s) => s.id);
              const sectionReady = sectionIds.filter((id) => ready.has(id)).length;
              const allReady = sectionReady === sectionIds.length;
              if (onlyReady && sectionReady === 0) return null;

              return (
                <div key={section.id} className="mb-2">
                  <div className="group/sec relative flex items-center">
                    <button
                      aria-expanded={open}
                      aria-label={`${open ? "Collapse" : "Expand"} ${section.title}`}
                      className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted outline-none transition-colors hover:bg-default hover:text-foreground focus-visible:bg-default"
                      type="button"
                      onClick={() => toggleFolded(section.id)}
                    >
                      <Caret aria-hidden="true" className="size-3.5" />
                    </button>
                    <button
                      className={`${ROW} px-1.5 text-sm font-semibold ${sectionHidden ? "text-muted/50" : section.id === selectedSectionId ? "text-foreground" : "text-foreground/85"} ${CAN_HIDE ? "pr-8" : ""}`}
                      disabled={sectionHidden}
                      type="button"
                      onClick={() => jumpToSection(section.id)}
                    >
                      <span className="min-w-0 flex-1 truncate">{section.title}</span>
                      {sectionReady > 0 ? (
                        <span className="tabular flex items-center gap-1 text-xs font-medium text-success" title={`${sectionReady} of ${sectionIds.length} ready for dev`}>
                          <CodeXml aria-hidden="true" className="size-3" />
                          {allReady ? null : sectionReady}
                        </span>
                      ) : null}
                      <span className="tabular pr-1 text-xs font-normal text-muted">
                        {shown === section.screens.length ? shown : `${shown}/${section.screens.length}`}
                      </span>
                    </button>
                    {CAN_MARK && !sectionHidden ? (
                      <button
                        aria-label={`${allReady ? "Unmark" : "Mark"} all of ${section.title} as ready for dev`}
                        className="absolute right-8 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md bg-surface text-muted opacity-0 outline-none transition-opacity hover:bg-default hover:text-success focus-visible:bg-default focus-visible:opacity-100 group-hover/sec:opacity-100"
                        title={allReady ? "Unmark the whole section" : "Mark the whole section ready for dev"}
                        type="button"
                        onClick={() => markReady(sectionIds)}
                      >
                        <CodeXml aria-hidden="true" className="size-3.5" />
                      </button>
                    ) : null}
                    {CAN_HIDE ? (
                      <button
                        aria-label={`${sectionHidden ? "Show" : "Hide"} the whole ${section.title} section`}
                        aria-pressed={sectionHidden}
                        className={`absolute right-1 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md bg-surface text-muted outline-none transition-opacity hover:bg-default hover:text-foreground focus-visible:bg-default focus-visible:opacity-100 ${
                          sectionHidden ? "opacity-100" : "opacity-0 group-hover/sec:opacity-100"
                        }`}
                        type="button"
                        onClick={() => toggleHidden(section.id)}
                      >
                        <SectionEye aria-hidden="true" className="size-3.5" />
                      </button>
                    ) : null}
                  </div>

                  {open
                    ? (onlyReady ? section.screens.filter((s) => ready.has(s.id)) : section.screens).map((screen, index, list) => {
                        const startsRow = screen.row && screen.row !== list[index - 1]?.row;
                        const isReady = ready.has(screen.id);
                        const isHidden = sectionHidden || hidden.has(screen.id);
                        const isSelected = screen.id === selectedId;
                        const EyeIcon = isHidden ? EyeOff : Eye;

                        return (
                          <Fragment key={screen.id}>
                          {startsRow ? (
                            <p className="mb-0.5 ml-9 mr-2 mt-2.5 flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted/80 after:h-px after:flex-1 after:bg-border">
                              {screen.row}
                            </p>
                          ) : null}
                          <div className="group relative">
                            <button
                              aria-current={isSelected ? "true" : undefined}
                              className={`${ROW} pl-9 ${CAN_MARK ? "pr-16" : "pr-9"} ${
                                isSelected ? "bg-accent-soft text-accent" : isHidden ? "text-muted/50" : "text-muted"
                              }`}
                              disabled={isHidden}
                              type="button"
                              onClick={() => jumpToScreen(screen.id)}
                            >
                              <span className="min-w-0 flex-1 truncate">{screen.title}</span>
                            </button>
                            {CAN_MARK && !isHidden ? (
                              <button
                                aria-label={`${isReady ? "Unmark" : "Mark"} ${screen.title} as ready for dev`}
                                aria-pressed={isReady}
                                className={`absolute right-8 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md outline-none transition-opacity hover:bg-default focus-visible:bg-default focus-visible:opacity-100 ${
                                  isReady ? "text-success opacity-100" : "text-muted opacity-0 hover:text-success group-hover:opacity-100"
                                }`}
                                title={isReady ? "Ready for dev. Click to unmark" : "Mark ready for dev"}
                                type="button"
                                onClick={() => markReady([screen.id])}
                              >
                                <CodeXml aria-hidden="true" className="size-3.5" />
                              </button>
                            ) : isReady ? (
                              <span className="pointer-events-none absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center text-success" title="Ready for dev">
                                <CodeXml aria-hidden="true" className="size-3.5" />
                              </span>
                            ) : null}
                            {CAN_HIDE && !sectionHidden ? (
                            <button
                              aria-label={`${isHidden ? "Show" : "Hide"} ${screen.title}`}
                              aria-pressed={isHidden}
                              className={`absolute right-1 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md outline-none transition-opacity hover:bg-default hover:text-foreground focus-visible:bg-default focus-visible:opacity-100 ${
                                isHidden ? "text-muted opacity-100" : "text-muted opacity-0 group-hover:opacity-100"
                              }`}
                              type="button"
                              onClick={() => toggleHidden(screen.id)}
                            >
                              <EyeIcon aria-hidden="true" className="size-3.5" />
                            </button>
                            ) : null}
                          </div>
                          </Fragment>
                        );
                      })
                    : null}
                </div>
              );
            })}
          </nav>

          <Separator />
          <div className="flex flex-col gap-0.5 p-2">
            <Link className={`${ROW} text-muted hover:text-foreground`} to="/">
              <Globe aria-hidden="true" className="size-3.5" />
              <span className="min-w-0 flex-1 truncate">Landing page</span>
              <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
            </Link>
            <Link className={`${ROW} text-muted hover:text-foreground`} to="/studio/system">
              <SwatchBook aria-hidden="true" className="size-3.5" />
              <span className="min-w-0 flex-1 truncate">Design system</span>
              <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
            </Link>
          </div>
        </aside>
      ) : (
        <div className="absolute left-3 top-3 z-10 rounded-xl border border-border bg-surface p-1 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.7)]">
          <Button isIconOnly aria-label="Show sections panel" size="sm" variant="ghost" onPress={() => setPanelOpen(true)}>
            <PanelLeftOpen className="size-4" />
          </Button>
        </div>
      )}

      <div
        aria-label="Board controls"
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-border bg-surface p-1.5 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.7)]"
        role="toolbar"
      >
        <Button isIconOnly aria-label="Zoom out" size="sm" variant="ghost" onPress={() => zoomBy(0.8, undefined, true)}>
          <Minus className="size-4" />
        </Button>
        <Button
          aria-label={`Zoom ${zoom} percent. Reset to 100 percent`}
          className="tabular w-[58px] px-0"
          size="sm"
          variant="ghost"
          onPress={() => zoomTo(1)}
        >
          {zoom}%
        </Button>
        <Button isIconOnly aria-label="Zoom in" size="sm" variant="ghost" onPress={() => zoomBy(1.25, undefined, true)}>
          <Plus className="size-4" />
        </Button>
        <Separator className="mx-1 h-5" orientation="vertical" />
        <Button aria-label="Fit all sections in view" size="sm" variant="ghost" onPress={() => fitAll()}>
          <Scan className="size-4" />
          <span className="max-sm:hidden">Fit all</span>
        </Button>
        {selectedId && (CAN_MARK || ready.has(selectedId)) ? (
          <>
            <Separator className="mx-1 h-5" orientation="vertical" />
            {/* Like Figma's toolbar button: mark the selected screen once it is final. */}
            <Button
              className={ready.has(selectedId) ? "bg-success/15 text-success hover:bg-success/20" : ""}
              isDisabled={!CAN_MARK}
              size="sm"
              variant="ghost"
              onPress={() => markReady([selectedId])}
            >
              <CodeXml className="size-4" />
              <span className="max-sm:hidden">{ready.has(selectedId) ? "Ready for dev" : "Mark ready for dev"}</span>
            </Button>
          </>
        ) : null}
        <Separator className="mx-1 h-5" orientation="vertical" />
        <Button isDisabled={layout.screens.length === 0} size="sm" variant="secondary" onPress={presentCurrent}>
          <Maximize className="size-4" />
          Full screen
        </Button>
      </div>

      {presentingId ? (
        <Presenter id={presentingId} screens={layout.screens} onClose={closePresenter} onNavigate={present} />
      ) : null}
    </div>
  );
}

const ROW =
  "flex min-h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-[13px] outline-none transition-colors duration-150 enabled:hover:bg-default [a&]:hover:bg-default focus-visible:bg-default";

const HIDDEN_KEY = "sm-board-hidden";
const FOLDED_KEY = "sm-board-folded";

function loadIds(key: string): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return new Set(Array.isArray(saved) ? saved.filter((v): v is string => typeof v === "string") : []);
  } catch {
    return new Set();
  }
}

function saveIds(key: string, ids: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...ids]));
  } catch {
    // Storage can be unavailable; the choice still holds until the page reloads.
  }
}

function toggled(ids: Set<string>, id: string) {
  const next = new Set(ids);
  if (!next.delete(id)) next.add(id);
  return next;
}

function withLabel(rect: Rect, margin: number): Rect {
  return {
    x: rect.x - margin,
    y: rect.y - LABEL_H - margin,
    w: rect.w + margin * 2,
    h: rect.h + LABEL_H + margin * 2,
  };
}

/** The green mark Figma puts on a frame that is ready to build. */
export function ReadyBadge() {
  return (
    <span className="flex flex-none items-center gap-1 rounded-md bg-success/15 px-1.5 py-0.5 text-[11px] font-medium leading-4 text-success">
      <CodeXml aria-hidden="true" className="size-3" />
      <span className="board-ready-text">Ready for dev</span>
    </span>
  );
}

interface WorldProps {
  layout: BoardLayout;
  ready: Set<string>;
  selectedId: string | null;
  selectedSectionId: string | null;
}

/** Everything drawn on the canvas. Memoised so panning and zooming never re-render it. */
const World = memo(function World({ layout, ready, selectedId, selectedSectionId }: WorldProps) {
  const isActive = (id: string) => id === selectedId || id === selectedSectionId;
  const allReady = (ids: string[]) => ids.length > 0 && ids.every((id) => ready.has(id));

  return (
    <>
      {layout.sections.map((section) => (
        <Fragment key={section.id}>
          <div
            className="absolute rounded-[44px] border border-border bg-surface/55"
            style={{ left: section.rect.x, top: section.rect.y, width: section.rect.w, height: section.rect.h }}
          />
          <div
            className={`board-label flex cursor-pointer items-center gap-2.5 pb-2.5 text-lg font-semibold ${
              section.id === selectedSectionId ? "text-foreground" : "text-foreground/75"
            }`}
            data-section-id={section.id}
            style={{
              left: section.rect.x + 6,
              top: section.rect.y,
              maxWidth: `calc(var(--k) * ${section.rect.w - 12}px)`,
            }}
          >
            <span className="truncate">{section.title}</span>
            {allReady(section.screens.map((s) => s.id)) ? <ReadyBadge /> : null}
          </div>
          {section.rows.map((row) => (
            <Fragment key={row.label}>
              {/* A group inside the section: its own frame, with its name sitting on the top edge like a tab. */}
              <div
                className="absolute rounded-[40px] border border-foreground/15 bg-foreground/[0.035]"
                style={{ left: row.rect.x, top: row.rect.y, width: row.rect.w, height: row.rect.h }}
              />
              <div
                className={`board-tab flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 text-[13px] font-medium ${
                  allReady(row.screenIds) ? "border-success/50 text-success" : "border-foreground/20 text-foreground"
                }`}
                style={{ left: row.rect.x + 40, top: row.rect.y }}
              >
                {allReady(row.screenIds) ? <CodeXml aria-hidden="true" className="size-3.5" /> : null}
                {row.label}
              </div>
            </Fragment>
          ))}
        </Fragment>
      ))}

      <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 size-px overflow-visible">
        {layout.links.map((link) => {
          const active = isActive(link.from) || isActive(link.to) ? "true" : undefined;
          return (
            <g key={link.key}>
              <path className="board-link" d={link.d} data-active={active} />
              <g
                style={{
                  transform: `translate(${link.tip.x}px, ${link.tip.y}px) rotate(${link.tip.angle}deg) scale(var(--inv))`,
                }}
              >
                <path className="board-link" d="M-9,-5.5 L0,0 L-9,5.5" data-active={active} />
              </g>
            </g>
          );
        })}
      </svg>

      {layout.links.map((link) =>
        link.label ? (
          <div
            key={link.key}
            className="absolute whitespace-nowrap rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted"
            style={{
              left: link.mid.x,
              top: link.mid.y,
              transform: "translate(-50%, -50%) scale(var(--inv))",
            }}
          >
            {link.label}
          </div>
        ) : null,
      )}

      {layout.screens.map((screen) => {
        const selected = screen.id === selectedId;
        return (
          <Fragment key={screen.id}>
            <div
              className={`board-label board-name flex items-center gap-2 pb-3 text-[13px] ${selected ? "font-medium text-accent" : "text-muted"}`}
              data-screen-id={screen.id}
              style={{
                left: screen.rect.x + 20,
                top: screen.rect.y,
                // A name may run a little past its phone, into the gap before the next one.
                maxWidth: `calc(var(--k) * ${PHONE.w + 70}px)`,
              }}
            >
              <span className="truncate">{screen.title}</span>
              {ready.has(screen.id) ? <ReadyBadge /> : null}
            </div>
            <div
              className="board-screen"
              data-screen-id={screen.id}
              data-ready={ready.has(screen.id) ? "true" : undefined}
              data-selected={selected ? "true" : undefined}
              style={{ left: screen.rect.x, top: screen.rect.y, width: screen.rect.w, height: screen.rect.h }}
            >
              {/* On the board a screen is a picture: no clicks or focus land inside it. */}
              <div inert className="pointer-events-none">
                {screen.element ?? <PhoneFrame />}
              </div>
            </div>
          </Fragment>
        );
      })}
    </>
  );
});
