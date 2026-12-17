import type { SimpleIcon } from "simple-icons";

import type { LogoName } from "../screens/setup/logos.tsx";
import { AppLogo } from "../screens/setup/logos.tsx";

import {
  siApple,
  siGoogleplay,
  siHubspot,
  siQuickbooks,
  siTelegram,
} from "simple-icons";

/**
 * Other companies' logos, used to show which apps SlickMem reads from.
 * The list is a sample: swap it for the real set of supported apps.
 *
 * Always the real mark in its real colours. Logos with more than one colour
 * (Gmail, Google Calendar, Google Drive, Messenger) come from the app's own
 * set in screens/setup/logos.tsx. The rest are one-colour marks by design, so
 * they are drawn in the brand's own colour (`icon`).
 */
export const APPS: { name: string; logo?: LogoName; icon?: SimpleIcon }[] = [
  { name: "Gmail", logo: "gmail" },
  { name: "WhatsApp", logo: "whatsapp" },
  { name: "Google Calendar", logo: "googleCalendar" },
  { name: "Google Drive", logo: "googleDrive" },
  { name: "HubSpot", icon: siHubspot },
  { name: "QuickBooks", icon: siQuickbooks },
  { name: "Telegram", icon: siTelegram },
  { name: "Slack", logo: "slack" },
  { name: "Notion", logo: "notion" },
  { name: "Messenger", logo: "messenger" },
];

/** One app's real logo, in a square box `size` wide. */
export function AppMark({ app, size = 20 }: { app: (typeof APPS)[number]; size?: number }) {
  if (app.logo) return <AppLogo name={app.logo} size={size} />;
  return app.icon ? <Logo color="brand" icon={app.icon} size={Math.round(size * 0.9)} /> : null;
}

/** A logo in one colour: `color="brand"` uses the company's own colour (black ones turn white). */
export function Logo({ icon, size = 20, color }: { icon: SimpleIcon; size?: number; color?: "brand" }) {
  const fill = color === "brand" ? (icon.hex === "000000" ? "#ffffff" : `#${icon.hex}`) : "currentColor";

  return (
    <svg aria-hidden="true" fill={fill} height={size} viewBox="0 0 24 24" width={size}>
      <path d={icon.path} />
    </svg>
  );
}

/**
 * App Store and Google Play buttons in the page's own glass style.
 * Placeholder: at launch, each store requires its official badge artwork.
 */
export function StoreBadge({ store }: { store: "apple" | "google" }) {
  const apple = store === "apple";

  return (
    <button className="lp-store" type="button">
      <Logo icon={apple ? siApple : siGoogleplay} size={apple ? 26 : 22} />
      <span>
        <small>{apple ? "Download on the" : "Get it on"}</small>
        <b>{apple ? "App Store" : "Google Play"}</b>
      </span>
    </button>
  );
}

/* ---- Placeholder QR code ---- */

const N = 25;

function finder(x: number, y: number, ox: number, oy: number) {
  const dx = x - ox;
  const dy = y - oy;
  if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
  const ring = dx === 0 || dy === 0 || dx === 6 || dy === 6;
  const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
  return ring || core;
}

/** Fixed, made-up pattern: it looks like a QR code but does not scan. */
function cells() {
  const on: [number, number][] = [];
  let seed = 7;
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      const corner = finder(x, y, 0, 0) ?? finder(x, y, N - 7, 0) ?? finder(x, y, 0, N - 7);
      const nearCorner = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
      const middle = x > 8 && x < 16 && y > 8 && y < 16;
      if (middle) continue;
      if (corner === true || (corner === null && !nearCorner && seed % 100 < 48)) on.push([x, y]);
    }
  }
  return on;
}

const CELLS = cells();

/**
 * A stand-in for the "scan to download" code. Replace with a real QR code
 * that points at the store page once the app is listed.
 */
export function FakeQr({ size = 132 }: { size?: number }) {
  return (
    <svg aria-hidden="true" height={size} viewBox={`-1 -1 ${N + 2} ${N + 2}`} width={size}>
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} fill="#0a1a4a" height="0.9" rx="0.28" width="0.9" x={x + 0.05} y={y + 0.05} />
      ))}
      <rect fill="#2c68ff" height="6" rx="1.8" width="6" x="9.5" y="9.5" />
      <circle cx="12.5" cy="12.5" fill="#fff" r="1.5" />
      <path d="M9.9 13.1a2.9 1.15 -24 0 0 5.2 -1.2" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="0.5" />
    </svg>
  );
}
