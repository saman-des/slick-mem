import { createContext, useContext } from "react";

interface BoardNav {
  /** True when the screen is open full screen and can be clicked through. */
  live: boolean;
  /** Jump to another screen by its board id. Does nothing on the board itself. */
  go: (screenId: string) => void;
  /** Whether a screen with this id has been built yet. Buttons to missing screens stay unwired. */
  has: (screenId: string) => boolean;
}

export const BoardNavContext = createContext<BoardNav>({ live: false, go: () => {}, has: () => false });

/** Lets a screen's buttons move to the next screen while it is open full screen. */
export function useBoardNav() {
  return useContext(BoardNavContext);
}
