import type { ReactNode } from "react";

import type { BoardLink, BoardSection } from "../data/board.tsx";

/** Outer size of one phone on the board (390 x 844 screen plus the bezel). */
export const PHONE = { w: 410, h: 864 };

const SCREEN_GAP = 150;
const SECTION_PAD = 72;
const SECTION_GAP = 280;
/** Space between two lines of screens in one section. */
const ROW_GAP = 130;
/** Space above a line of screens for its name, when the section names its lines. */
export const ROW_LABEL_H = 170;
/** A named line is framed: the frame starts this far down, and pads its screens by this much. */
const ROW_TOP = 56;
const ROW_PAD = 36;
/** Space above each phone for its name. */
export const LABEL_H = 44;
const EDGE_GAP = 14;

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PlacedScreen {
  id: string;
  title: string;
  element?: ReactNode;
  sectionId: string;
  rect: Rect;
}

export interface PlacedSection {
  id: string;
  title: string;
  rect: Rect;
  screens: PlacedScreen[];
  /** Named lines of screens, when the section has them. Each is a framed group of its own. */
  rows: { label: string; rect: Rect; screenIds: string[] }[];
}

export interface PlacedLink {
  key: string;
  from: string;
  to: string;
  label?: string;
  /** SVG path in board coordinates. */
  d: string;
  /** Arrow tip: position and direction in degrees. */
  tip: { x: number; y: number; angle: number };
  mid: { x: number; y: number };
}

export interface BoardLayout {
  sections: PlacedSection[];
  screens: PlacedScreen[];
  links: PlacedLink[];
  bounds: Rect;
}

/** Sections stack top to bottom; each one lays its screens out left to right. */
export function computeLayout(sections: BoardSection[], links: BoardLink[]): BoardLayout {
  const placedSections: PlacedSection[] = [];
  let y = 0;

  for (const section of sections) {
    // Screens that share a row name sit on one line. No names: one line.
    const lines: { label: string; screens: BoardSection["screens"] }[] = [];
    for (const screen of section.screens) {
      const label = screen.row ?? "";
      const line = lines.find((l) => l.label === label);
      if (line) line.screens.push(screen);
      else lines.push({ label, screens: [screen] });
    }
    if (lines.length === 0) lines.push({ label: "", screens: [] });

    const named = lines.some((l) => l.label);
    const lineH = (named ? ROW_LABEL_H : 0) + LABEL_H + PHONE.h;
    const widest = Math.max(1, ...lines.map((l) => l.screens.length));
    const rect: Rect = {
      x: 0,
      y,
      w: SECTION_PAD * 2 + widest * PHONE.w + (widest - 1) * SCREEN_GAP,
      h: SECTION_PAD * 2 + lines.length * lineH + (lines.length - 1) * ROW_GAP,
    };

    const screens: PlacedScreen[] = [];
    const rows: PlacedSection["rows"] = [];
    lines.forEach((line, r) => {
      const top = rect.y + SECTION_PAD + r * (lineH + ROW_GAP);
      if (named && line.label) {
        const n = Math.max(1, line.screens.length);
        rows.push({
          label: line.label,
          screenIds: line.screens.map((s) => s.id),
          rect: {
            x: rect.x + SECTION_PAD - ROW_PAD,
            y: top + ROW_TOP,
            w: n * PHONE.w + (n - 1) * SCREEN_GAP + ROW_PAD * 2,
            h: lineH - ROW_TOP + ROW_PAD,
          },
        });
      }
      line.screens.forEach((screen, i) => {
        screens.push({
          ...screen,
          sectionId: section.id,
          rect: {
            x: rect.x + SECTION_PAD + i * (PHONE.w + SCREEN_GAP),
            y: top + (named ? ROW_LABEL_H : 0) + LABEL_H,
            w: PHONE.w,
            h: PHONE.h,
          },
        });
      });
    });

    placedSections.push({ id: section.id, title: section.title, rect, screens, rows });
    y += rect.h + SECTION_GAP;
  }

  const placedScreens = placedSections.flatMap((s) => s.screens);

  // What an arrow can attach to. A screen's box includes its name above it.
  const anchors = new Map<string, { rect: Rect; sectionIndex: number; isSection: boolean }>();
  placedSections.forEach((section, index) => {
    anchors.set(section.id, { rect: section.rect, sectionIndex: index, isSection: true });
    for (const screen of section.screens) {
      anchors.set(screen.id, {
        rect: { ...screen.rect, y: screen.rect.y - LABEL_H, h: screen.rect.h + LABEL_H },
        sectionIndex: index,
        isSection: false,
      });
    }
  });

  const placedLinks: PlacedLink[] = [];
  for (const link of links) {
    const a = anchors.get(link.from);
    const b = anchors.get(link.to);
    if (!a || !b || link.from === link.to) continue;
    const skipsSections =
      a.isSection && b.isSection && Math.abs(a.sectionIndex - b.sectionIndex) > 1;
    placedLinks.push({
      key: `${link.from}->${link.to}`,
      from: link.from,
      to: link.to,
      label: link.label,
      ...route(a.rect, b.rect, skipsSections),
    });
  }

  const width = Math.max(0, ...placedSections.map((s) => s.rect.w));
  const height = placedSections.length
    ? placedSections[placedSections.length - 1].rect.y + placedSections[placedSections.length - 1].rect.h
    : 0;

  return {
    sections: placedSections,
    screens: placedScreens,
    links: placedLinks,
    // Room on the left for arrows that curve around sections.
    bounds: { x: -120, y: -60, w: width + 240, h: height + 120 },
  };
}

function route(a: Rect, b: Rect, aroundTheSide: boolean) {
  const acx = a.x + a.w / 2;
  const acy = a.y + a.h / 2;
  const bcx = b.x + b.w / 2;
  const bcy = b.y + b.h / 2;
  const sameRow = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0;

  if (sameRow) {
    const forward = b.x >= a.x;
    const sx = forward ? a.x + a.w + EDGE_GAP : a.x - EDGE_GAP;
    const tx = forward ? b.x - EDGE_GAP : b.x + b.w + EDGE_GAP;
    const bend = Math.max(30, Math.abs(tx - sx) / 2) * (forward ? 1 : -1);
    return cubic([sx, acy], [sx + bend, acy], [tx - bend, bcy], [tx, bcy], forward ? 0 : 180);
  }

  if (aroundTheSide) {
    // Sections that are not neighbours: curve around the left edge instead of crossing what lies between.
    const sx = a.x - EDGE_GAP;
    const tx = b.x - EDGE_GAP;
    const out = Math.min(sx, tx) - 260;
    return cubic([sx, acy], [out, acy], [out, bcy], [tx, bcy], 0);
  }

  const down = b.y >= a.y;
  const sy = down ? a.y + a.h + EDGE_GAP : a.y - EDGE_GAP;
  const ty = down ? b.y - EDGE_GAP : b.y + b.h + EDGE_GAP;
  const bend = Math.max(40, Math.abs(ty - sy) / 2) * (down ? 1 : -1);
  // Where the two boxes overlap side to side, run the arrow straight through the middle of that overlap.
  const overlapLeft = Math.max(a.x, b.x);
  const overlapRight = Math.min(a.x + a.w, b.x + b.w);
  const straight = overlapRight > overlapLeft ? (overlapLeft + overlapRight) / 2 : null;
  const sx = straight ?? acx;
  const tx = straight ?? bcx;
  return cubic([sx, sy], [sx, sy + bend], [tx, ty - bend], [tx, ty], down ? 90 : -90);
}

type Point = [number, number];

function cubic(p0: Point, p1: Point, p2: Point, p3: Point, angle: number) {
  return {
    d: `M${p0[0]},${p0[1]} C${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`,
    tip: { x: p3[0], y: p3[1], angle },
    mid: {
      x: (p0[0] + 3 * p1[0] + 3 * p2[0] + p3[0]) / 8,
      y: (p0[1] + 3 * p1[1] + 3 * p2[1] + p3[1]) / 8,
    },
  };
}
