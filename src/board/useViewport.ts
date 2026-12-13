import type { RefObject } from "react";

import { useCallback, useEffect, useRef } from "react";

import type { Rect } from "./layout.ts";

export interface View {
  /** Offset of the board on screen, in pixels. */
  x: number;
  y: number;
  /** Zoom: 1 is 100%. */
  k: number;
}

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export const MIN_ZOOM = 0.05;
export const MAX_ZOOM = 4;
/** How much one click of a mouse wheel zooms, with Ctrl held. */
const WHEEL_STEP = 1.12;

/** Below this zoom a screen is too small for the blur behind glass to be seen. */
const FAR_ZOOM = 0.5;

const STORAGE_KEY = "sm-board-view-2";
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

interface Options {
  container: RefObject<HTMLDivElement | null>;
  world: RefObject<HTMLDivElement | null>;
  /** Called whenever the zoom level changes. */
  onZoom: (k: number) => void;
  /** A click or tap that was not a drag. `count` is 2 for a double-click. */
  onTap: (target: Element, count: 1 | 2) => void;
}

/**
 * Figma-style navigation for the board:
 * drag to pan, scroll to pan, Ctrl/Cmd + scroll or pinch to zoom at the pointer.
 * The view is written straight to the DOM so panning never re-renders the screens.
 */
export function useViewport({ container, world, onZoom, onTap }: Options) {
  const view = useRef<View>({ x: 0, y: 0, k: 1 });
  const frame = useRef(0);
  const saveTimer = useRef(0);
  const settleTimer = useRef(0);
  const moving = useRef(false);
  /** True once the user has moved the board themselves (drag, scroll, a button, a jump). */
  const interacted = useRef(false);
  const callbacks = useRef({ onZoom, onTap });
  callbacks.current = { onZoom, onTap };

  const apply = useCallback(
    (next: View) => {
      const k = clamp(next.k, MIN_ZOOM, MAX_ZOOM);
      const changedZoom = k !== view.current.k;
      view.current = { x: next.x, y: next.y, k };

      const worldEl = world.current;
      const containerEl = container.current;
      if (!worldEl || !containerEl) return;

      // While the board is moving it is stretched as a picture instead of being redrawn on every
      // frame; a moment after it stops it is redrawn once, sharp. This is what keeps zooming smooth.
      if (!moving.current) {
        moving.current = true;
        worldEl.style.willChange = "transform";
      }
      window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => {
        moving.current = false;
        worldEl.style.willChange = "";
      }, 160);

      // Seen from far away, the costly effects inside each screen are switched off (see index.css).
      const far = k < FAR_ZOOM;
      if (far !== (worldEl.dataset.far === "true")) {
        if (far) worldEl.dataset.far = "true";
        else delete worldEl.dataset.far;
      }

      // Further out still, a screen's name no longer fits above it, so the names step aside for the group tabs.
      worldEl.toggleAttribute("data-tiny", k < 0.2);

      worldEl.style.transform = `translate(${next.x}px, ${next.y}px) scale(${k})`;
      worldEl.style.setProperty("--k", String(k));
      worldEl.style.setProperty("--inv", String(1 / k));

      // Keep the dot grid readable: double or halve its spacing as you zoom.
      let step = 24 * k;
      while (step < 18) step *= 2;
      while (step >= 36) step /= 2;
      containerEl.style.backgroundSize = `${step}px ${step}px`;
      containerEl.style.backgroundPosition = `${next.x % step}px ${next.y % step}px`;

      if (changedZoom) callbacks.current.onZoom(k);

      window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(() => {
        try {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(view.current));
        } catch {
          // Storage can be unavailable; the board still works, it just won't remember its position.
        }
      }, 250);
    },
    [container, world],
  );

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);

  /** Move to a view, gliding there unless the user prefers reduced motion. */
  const setView = useCallback(
    (target: View, animate = true) => {
      stop();
      // Every user-triggered move glides; only the automatic first framing does not.
      if (animate) interacted.current = true;
      const el = container.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!el || !animate || reduced) {
        apply(target);
        return;
      }

      const { width, height } = el.getBoundingClientRect();
      const from = view.current;
      const k1 = clamp(target.k, MIN_ZOOM, MAX_ZOOM);
      // Glide the centre of the view and the zoom together, so the motion reads as one move.
      const c0 = { x: (width / 2 - from.x) / from.k, y: (height / 2 - from.y) / from.k };
      const c1 = { x: (width / 2 - target.x) / k1, y: (height / 2 - target.y) / k1 };
      const start = performance.now();
      const duration = 380;

      const tick = (now: number) => {
        const t = clamp((now - start) / duration, 0, 1);
        const e = t === 1 ? 1 : 1 - 2 ** (-10 * t);
        const k = from.k * (k1 / from.k) ** e;
        const cx = c0.x + (c1.x - c0.x) * e;
        const cy = c0.y + (c1.y - c0.y) * e;
        apply({ x: width / 2 - cx * k, y: height / 2 - cy * k, k });
        if (t < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [apply, container, stop],
  );

  /** Zoom by a factor, keeping one on-screen point still (the centre by default). */
  const zoomBy = useCallback(
    (factor: number, at?: { x: number; y: number }, animate = false) => {
      const el = container.current;
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      const p = at ?? { x: width / 2, y: height / 2 };
      const v = view.current;
      const k = clamp(v.k * factor, MIN_ZOOM, MAX_ZOOM);
      const ratio = k / v.k;
      setView({ x: p.x - (p.x - v.x) * ratio, y: p.y - (p.y - v.y) * ratio, k }, animate);
    },
    [container, setView],
  );

  /** Zoom to an exact level around the centre of the view. */
  const zoomTo = useCallback(
    (k: number) => zoomBy(k / view.current.k, undefined, true),
    [zoomBy],
  );

  /** Frame a rectangle of the board in the visible area. */
  const fitRect = useCallback(
    (rect: Rect, options: { insets?: Partial<Insets>; maxZoom?: number; animate?: boolean } = {}) => {
      const el = container.current;
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      const inset = { top: 0, right: 0, bottom: 0, left: 0, ...options.insets };
      const pad = 40;
      const availW = Math.max(80, width - inset.left - inset.right - pad * 2);
      const availH = Math.max(80, height - inset.top - inset.bottom - pad * 2);
      const k = clamp(
        Math.min(availW / rect.w, availH / rect.h, options.maxZoom ?? 1),
        MIN_ZOOM,
        MAX_ZOOM,
      );
      setView(
        {
          x: inset.left + pad + (availW - rect.w * k) / 2 - rect.x * k,
          y: inset.top + pad + (availH - rect.h * k) / 2 - rect.y * k,
          k,
        },
        options.animate ?? true,
      );
    },
    [container, setView],
  );

  /** Restore the last position from this browser session, if there is one. */
  const restore = useCallback(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as View | null;
      if (saved && [saved.x, saved.y, saved.k].every(Number.isFinite)) {
        apply(saved);
        callbacks.current.onZoom(view.current.k);
        return true;
      }
    } catch {
      // Ignore unreadable storage and fall back to fitting the board.
    }
    return false;
  }, [apply]);

  useEffect(() => {
    const el = container.current;
    if (!el) return;

    const local = (e: { clientX: number; clientY: number }) => {
      const box = el.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      stop();
      interacted.current = true;
      const unit = e.deltaMode === 1 ? 16 : 1;
      const v = view.current;

      if (e.ctrlKey || e.metaKey) {
        // A mouse wheel arrives in big clicks: each click is one small, fixed step (12%),
        // so zooming is fine-grained. A trackpad pinch arrives as many tiny moves and follows the fingers.
        const delta = e.deltaY * unit;
        const isWheelClick = Math.abs(delta) >= 40;
        const factor = isWheelClick ? (delta < 0 ? WHEEL_STEP : 1 / WHEEL_STEP) : Math.exp(-delta * 0.01);
        const p = local(e);
        const k = clamp(v.k * factor, MIN_ZOOM, MAX_ZOOM);
        const ratio = k / v.k;
        apply({ x: p.x - (p.x - v.x) * ratio, y: p.y - (p.y - v.y) * ratio, k });
        return;
      }

      let dx = e.deltaX * unit;
      let dy = e.deltaY * unit;
      if (e.shiftKey && dx === 0) [dx, dy] = [dy, 0];
      apply({ x: v.x - dx, y: v.y - dy, k: v.k });
    };

    const pointers = new Map<number, { x: number; y: number }>();
    let moved = 0;
    let downTarget: Element | null = null;
    let lastTap = { time: 0, target: null as Element | null };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0 && e.button !== 1) return;
      if (e.button === 1) e.preventDefault();
      stop();
      interacted.current = true;
      el.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        moved = 0;
        downTarget = e.button === 0 ? (e.target as Element) : null;
      } else {
        // A second finger means a pinch, never a tap.
        moved = Number.POSITIVE_INFINITY;
      }
      el.dataset.dragging = "true";
    };

    const onPointerMove = (e: PointerEvent) => {
      const p = pointers.get(e.pointerId);
      if (!p) return;
      const v = view.current;

      if (pointers.size === 1) {
        const dx = e.clientX - p.x;
        const dy = e.clientY - p.y;
        moved += Math.abs(dx) + Math.abs(dy);
        p.x = e.clientX;
        p.y = e.clientY;
        apply({ x: v.x + dx, y: v.y + dy, k: v.k });
        return;
      }

      if (pointers.size === 2) {
        const other = [...pointers.entries()].find(([id]) => id !== e.pointerId)?.[1];
        if (!other) return;
        const before = {
          dist: Math.hypot(p.x - other.x, p.y - other.y),
          mid: local({ clientX: (p.x + other.x) / 2, clientY: (p.y + other.y) / 2 }),
        };
        p.x = e.clientX;
        p.y = e.clientY;
        const after = {
          dist: Math.hypot(p.x - other.x, p.y - other.y),
          mid: local({ clientX: (p.x + other.x) / 2, clientY: (p.y + other.y) / 2 }),
        };
        const k = clamp(v.k * (after.dist / Math.max(1, before.dist)), MIN_ZOOM, MAX_ZOOM);
        const ratio = k / v.k;
        apply({
          x: after.mid.x - (before.mid.x - v.x) * ratio,
          y: after.mid.y - (before.mid.y - v.y) * ratio,
          k,
        });
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointers.delete(e.pointerId)) return;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (pointers.size > 0) return;

      delete el.dataset.dragging;
      if (e.type === "pointerup" && moved < 5 && downTarget) {
        const now = performance.now();
        const isDouble = now - lastTap.time < 350 && lastTap.target === downTarget;
        lastTap = { time: isDouble ? 0 : now, target: downTarget };
        callbacks.current.onTap(downTarget, isDouble ? 2 : 1);
      }
      downTarget = null;
    };

    // Stop the browser's own middle-click scrolling from fighting the pan.
    const onAuxClick = (e: MouseEvent) => e.preventDefault();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("auxclick", onAuxClick);

    return () => {
      stop();
      window.clearTimeout(saveTimer.current);
      window.clearTimeout(settleTimer.current);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("auxclick", onAuxClick);
    };
  }, [apply, container, stop]);

  return { view, interacted, setView, zoomBy, zoomTo, fitRect, restore };
}
