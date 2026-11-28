import type { ReactNode } from "react";

import { Auth } from "../screens/auth/Auth.tsx";
import { Code } from "../screens/auth/Code.tsx";
import { ForgotPassword, NewPassword, PasswordUpdated } from "../screens/auth/Reset.tsx";
import { Splash } from "../screens/auth/Splash.tsx";
import { Welcome } from "../screens/auth/Welcome.tsx";
import { HomeA } from "../screens/home/HomeA.tsx";
import { HomeB } from "../screens/home/HomeB.tsx";
import { HomeC } from "../screens/home/HomeC.tsx";
import { HomeD } from "../screens/home/HomeD.tsx";
import { SetupApps, SetupBuilding, SetupNotify, SetupPromise, SetupSpace } from "../screens/setup/Setup.tsx";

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
      { id: "forgot-password", title: "Forgot password", element: <ForgotPassword /> },
      { id: "reset-code", title: "Reset code", element: <Code flow="reset" /> },
      { id: "new-password", title: "New password", element: <NewPassword /> },
      { id: "password-updated", title: "Password updated", element: <PasswordUpdated /> },
    ],
  },
  {
    id: "first-time-setup",
    title: "First-time setup",
    screens: [
      { id: "setup-space", title: "1 · Choose a space", element: <SetupSpace /> },
      { id: "setup-promise", title: "2 · The promise", element: <SetupPromise /> },
      { id: "setup-apps", title: "3 · Connect apps", element: <SetupApps /> },
      { id: "setup-building", title: "4 · Building memory", element: <SetupBuilding /> },
      { id: "setup-notify", title: "5 · Notifications", element: <SetupNotify /> },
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
  { from: "log-in", to: "forgot-password" },
  { from: "forgot-password", to: "reset-code" },
  { from: "reset-code", to: "new-password" },
  { from: "new-password", to: "password-updated" },
  { from: "setup-space", to: "setup-promise" },
  { from: "setup-promise", to: "setup-apps" },
  { from: "setup-apps", to: "setup-building" },
  { from: "setup-building", to: "setup-notify" },
  { from: "getting-in", to: "first-time-setup", label: "after sign-up" },
  { from: "first-time-setup", to: "home-explorations" },
];
