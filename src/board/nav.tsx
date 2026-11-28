import { createContext, useContext } from "react";

interface BoardNav {
  /** True when the screen is open full screen and can be clicked through. */
  live: boolean;
  /** Jump to another screen by its board id. Does nothing on the board itself. */
  go: (screenId: string) => void;
}

export const BoardNavContext = createContext<BoardNav>({ live: false, go: () => {} });

/** Lets a screen's buttons move to the next screen while it is open full screen. */
export function useBoardNav() {
  return useContext(BoardNavContext);
}
