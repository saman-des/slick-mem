import type { ReactNode } from "react";

import { Auth } from "../screens/auth/Auth.tsx";
import { Code } from "../screens/auth/Code.tsx";
import { Splash } from "../screens/auth/Splash.tsx";
import { Welcome } from "../screens/auth/Welcome.tsx";
import { HomeA } from "../screens/home/HomeA.tsx";
import { HomeB } from "../screens/home/HomeB.tsx";
import { HomeC } from "../screens/home/HomeC.tsx";
import { HomeBrief } from "../screens/home/HomeBrief.tsx";
import { HomeBriefB, HomeBriefC, HomeBriefD } from "../screens/home/HomeBriefMore.tsx";
import { HomeD } from "../screens/home/HomeD.tsx";
import { SetupApps, SetupBuilding, SetupFaceId, SetupFound, SetupNotify, SetupPromise } from "../screens/setup/Setup.tsx";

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
      { id: "text-code", title: "Text code", element: <Code /> },
      { id: "log-in", title: "Log in", element: <Auth mode="login" /> },
      { id: "login-code", title: "Log in code", element: <Code flow="login" /> },
    ],
  },
  {
    id: "first-time-setup",
    title: "First-time setup",
    screens: [
      { id: "setup-promise", title: "1 · The promise", element: <SetupPromise /> },
      { id: "setup-apps", title: "2 · Connect apps", element: <SetupApps /> },
      { id: "setup-building", title: "3 · Building memory", element: <SetupBuilding /> },
      { id: "setup-found", title: "4 · What I found", element: <SetupFound /> },
      { id: "setup-faceid", title: "5 · Face ID", element: <SetupFaceId /> },
      { id: "setup-notify", title: "6 · Notifications", element: <SetupNotify /> },
    ],
  },
  {
    id: "home-brief-section",
    title: "Home · the Brief, four versions",
    screens: [
      { id: "home-brief", title: "A · Cards", element: <HomeBrief /> },
      { id: "home-brief-b", title: "B · Focus", element: <HomeBriefB /> },
      { id: "home-brief-c", title: "C · Conversation", element: <HomeBriefC /> },
      { id: "home-brief-d", title: "D · Orbit", element: <HomeBriefD /> },
    ],
  },
  {
    id: "home-explorations",
    title: "Home · earlier directions",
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
  { from: "sign-up", to: "text-code" },
  { from: "log-in", to: "login-code" },
  { from: "setup-promise", to: "setup-apps" },
  { from: "setup-apps", to: "setup-building" },
  { from: "setup-building", to: "setup-found" },
  { from: "setup-found", to: "setup-faceid" },
  { from: "setup-faceid", to: "setup-notify" },
  { from: "getting-in", to: "first-time-setup", label: "after sign-up" },
  { from: "first-time-setup", to: "home-brief-section" },
];
