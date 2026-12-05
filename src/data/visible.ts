import { type BoardSection, sections } from "./board.tsx";
import saved from "./hidden.json";

/**
 * Which screens (and whole sections) are hidden.
 *
 * The list lives in the project (hidden.json, next to this file), not in one
 * browser, so the hosted site and every computer agree on it.
 *
 *   On your own computer (npm run dev): every screen is listed, hidden ones
 *   are greyed out, and the eye button hides or shows them. Each change is
 *   written straight into hidden.json.
 *
 *   On the hosted site: hidden screens do not exist. They are not on the
 *   board, not in the side panel, and cannot be opened by address. There is
 *   no eye button.
 *
 * A change only reaches the hosted site once hidden.json is uploaded.
 */

/** True only when running on your own computer. */
export const CAN_HIDE = import.meta.env.DEV;

export const SAVED_HIDDEN: string[] = saved;

/** The sections and screens this copy of the site is allowed to show. */
export const shownSections: BoardSection[] = CAN_HIDE
  ? sections
  : sections
      .filter((section) => !SAVED_HIDDEN.includes(section.id))
      .map((section) => ({ ...section, screens: section.screens.filter((s) => !SAVED_HIDDEN.includes(s.id)) }))
      .filter((section) => section.screens.length > 0);

/** Writes the hidden list into hidden.json, through the local dev server. */
export function saveHidden(ids: Iterable<string>) {
  if (!CAN_HIDE) return;
  void fetch("/__board/hidden", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify([...ids]),
  }).catch(() => {
    // The choice still holds on screen until the page reloads.
  });
}
