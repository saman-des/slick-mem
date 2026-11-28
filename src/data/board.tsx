import type { ReactNode } from "react";

import { Auth } from "../screens/auth/Auth.tsx";
import { Code } from "../screens/auth/Code.tsx";
import { Splash } from "../screens/auth/Splash.tsx";
import { Welcome } from "../screens/auth/Welcome.tsx";
import { HomeA } from "../screens/home/HomeA.tsx";
import { HomeB } from "../screens/home/HomeB.tsx";
import { HomeC } from "../screens/home/HomeC.tsx";
import { HomeD } from "../screens/home/HomeD.tsx";

export interface BoardScreen {
  /** Unique across the whole board. */
  id: string;
  title: string;
  /** The whole designed screen, phone frame included. Leave out for a blank phone. */
  element?: ReactNode;
}

export interface BoardSection {
  /** Unique across the whole board. */
  id: string;
  title: string;
  screens: BoardScreen[];
}

export interface BoardLink {
  /** Id of a section or a screen. */
  from: string;
  /** Id of a section or a screen. */
  to: string;
  /** Optional short note shown on the arrow, e.g. "after sign-in". */
  label?: string;
}

export const sections: BoardSection[] = [
  {
    id: "getting-in",
    title: "Getting in",
    screens: [
      { id: "splash", title: "Splash", element: <Splash /> },
      { id: "welcome", title: "Welcome", element: <Welcome /> },
      { id: "sign-up", title: "Sign up", element: <Auth mode="signup" /> },
      { id: "email-code", title: "Email code", element: <Code /> },
      { id: "log-in", title: "Log in", element: <Auth mode="login" /> },
    ],
  },
  {
    id: "home-explorations",
    title: "Home · four directions",
    screens: [
      { id: "home-a", title: "A · Horizon", element: <HomeA /> },
      { id: "home-b", title: "B · Halo", element: <HomeB /> },
      { id: "home-c", title: "C · Prism", element: <HomeC /> },
      { id: "home-d", title: "D · Dawn", element: <HomeD /> },
    ],
  },
];

/** Arrows on the board. Section-to-section shows how sections connect; screen-to-screen shows a flow. */
export const links: BoardLink[] = [
  { from: "splash", to: "welcome" },
  { from: "welcome", to: "sign-up" },
  { from: "sign-up", to: "email-code" },
  { from: "getting-in", to: "home-explorations" },
];
