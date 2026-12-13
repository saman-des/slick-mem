import saved from "./ready.json";
import { CAN_HIDE } from "./visible.ts";

/**
 * Which screens are marked "Ready for dev".
 *
 * Like Figma's Ready for dev status: the designer marks a screen once it is
 * final, and the developer builds only what carries the mark.
 *
 * The list lives in the project (ready.json, next to this file). On your own
 * computer (npm run dev) the board has buttons to mark and unmark screens, and
 * each change is written straight into ready.json. On the hosted site the
 * marks are shown but cannot be changed. A change only reaches the hosted
 * site once ready.json is uploaded.
 */
export const CAN_MARK = CAN_HIDE;

export const SAVED_READY: string[] = saved;

/** Writes the ready list into ready.json, through the local dev server. */
export function saveReady(ids: Iterable<string>) {
  if (!CAN_MARK) return;
  void fetch("/__board/ready", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify([...ids]),
  }).catch(() => {
    // The choice still holds on screen until the page reloads.
  });
}
