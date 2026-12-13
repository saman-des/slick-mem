import type { ReactNode } from "react";

import { Auth } from "../screens/auth/Auth.tsx";
import { Code } from "../screens/auth/Code.tsx";
import { YourName } from "../screens/auth/Name.tsx";
import { Restoring, SignInAlert, Unlock } from "../screens/auth/Return.tsx";
import { Splash } from "../screens/auth/Splash.tsx";
import { Welcome } from "../screens/auth/Welcome.tsx";
import { HomeA } from "../screens/home/HomeA.tsx";
import { HomeB } from "../screens/home/HomeB.tsx";
import { HomeC } from "../screens/home/HomeC.tsx";
import { Home, HomeClear } from "../screens/home/Home.tsx";
import { HomeEdit, HomePay, HomeWeek, HomeWhy } from "../screens/home/HomeDetail.tsx";
import { HomeD } from "../screens/home/HomeD.tsx";
import { Memory } from "../screens/memory/Memory.tsx";
import { MemoryChats } from "../screens/memory/MemoryChats.tsx";
import { MemoryDid, MemoryPacks } from "../screens/memory/MemoryDid.tsx";
import { MemoryDocuments, MemoryPlaces, MemoryPlans } from "../screens/memory/MemoryKinds.tsx";
import { MemoryApps, MemorySharing } from "../screens/memory/MemoryLinks.tsx";
import { MemoryMoney } from "../screens/memory/MemoryMoney.tsx";
import { MemoryAsk, MemoryFact, MemoryLearned, MemoryPeople, MemoryPerson } from "../screens/memory/MemoryScreens.tsx";
import { SetupApps, SetupBuilding, SetupFaceId, SetupFound, SetupNotify, SetupPromise } from "../screens/setup/Setup.tsx";

export interface BoardScreen {
  /** Unique across the whole board. */
  id: string;
  title: string;
  /**
   * Optional line within the section. Screens that share a row name sit side by
   * side on one line, under that name; a new name starts a new line below.
   */
  row?: string;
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
      { id: "splash", title: "Splash", row: "Sign up", element: <Splash /> },
      { id: "welcome", title: "Welcome", row: "Sign up", element: <Welcome /> },
      { id: "sign-up", title: "Your number", row: "Sign up", element: <Auth mode="signup" /> },
      { id: "text-code", title: "Text code", row: "Sign up", element: <Code /> },
      { id: "your-name", title: "Your name", row: "Sign up", element: <YourName /> },
      { id: "log-in", title: "Welcome back", row: "Log in", element: <Auth mode="login" /> },
      { id: "login-code", title: "Text code", row: "Log in", element: <Code flow="login" /> },
      { id: "login-restore", title: "Bringing your memory", row: "Log in", element: <Restoring /> },
      { id: "unlock", title: "Unlock", row: "Log in", element: <Unlock /> },
      { id: "signin-alert", title: "New sign-in alert", row: "Log in", element: <SignInAlert /> },
    ],
  },
  {
    id: "first-time-setup",
    title: "First-time setup",
    screens: [
      { id: "setup-promise", title: "1 · The promise", element: <SetupPromise /> },
      { id: "setup-apps", title: "2 · Pick apps", element: <SetupApps /> },
      { id: "setup-building", title: "3 · Building memory", element: <SetupBuilding /> },
      { id: "setup-found", title: "4 · What I found", element: <SetupFound /> },
      { id: "setup-faceid", title: "5 · Face ID", element: <SetupFaceId /> },
      { id: "setup-notify", title: "6 · Notifications", element: <SetupNotify /> },
    ],
  },
  {
    id: "home-section",
    title: "Home",
    screens: [
      { id: "home", title: "Home", row: "Needs you", element: <Home /> },
      { id: "home-why", title: "Why this?", row: "Needs you", element: <HomeWhy /> },
      { id: "home-edit", title: "Edit reply", row: "Needs you", element: <HomeEdit /> },
      { id: "home-pay", title: "Pay with Face ID", row: "Needs you", element: <HomePay /> },
      { id: "home-clear", title: "All clear", row: "All done", element: <HomeClear /> },
      { id: "home-week", title: "Your week", row: "All done", element: <HomeWeek /> },
    ],
  },
  {
    id: "memory-section",
    title: "Memory",
    screens: [
      { id: "memory", title: "Memory", row: "Look around", element: <Memory /> },
      { id: "memory-people", title: "People", row: "Look around", element: <MemoryPeople /> },
      { id: "memory-person", title: "One person", row: "Look around", element: <MemoryPerson /> },
      { id: "memory-fact", title: "One fact", row: "Look around", element: <MemoryFact /> },
      { id: "memory-ask", title: "Ask your past", row: "Ask and check", element: <MemoryAsk /> },
      { id: "memory-learned", title: "New this week", row: "Ask and check", element: <MemoryLearned /> },
      { id: "memory-plans", title: "Plans", row: "The other kinds", element: <MemoryPlans /> },
      { id: "memory-documents", title: "Documents", row: "The other kinds", element: <MemoryDocuments /> },
      { id: "memory-places", title: "Places", row: "The other kinds", element: <MemoryPlaces /> },
      { id: "memory-subscriptions", title: "Subscriptions", row: "Money", element: <MemoryMoney /> },
      { id: "memory-bills", title: "Bills", row: "Money", element: <MemoryMoney side="bills" /> },
      { id: "memory-did", title: "What Slick did", row: "What Slick did", element: <MemoryDid /> },
      { id: "memory-chats", title: "Chats", row: "What Slick did", element: <MemoryChats /> },
      { id: "memory-packs", title: "Pack history", row: "What Slick did", element: <MemoryPacks /> },
      { id: "memory-apps", title: "Connected apps", row: "Connections", element: <MemoryApps /> },
      { id: "memory-sharing", title: "Sharing", row: "Connections", element: <MemorySharing /> },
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
  { from: "text-code", to: "your-name" },
  { from: "log-in", to: "login-code" },
  { from: "login-code", to: "login-restore" },
  { from: "login-restore", to: "unlock" },
  { from: "setup-promise", to: "setup-apps" },
  { from: "setup-apps", to: "setup-building" },
  { from: "setup-building", to: "setup-found" },
  { from: "setup-found", to: "setup-faceid" },
  { from: "setup-faceid", to: "setup-notify" },
  { from: "getting-in", to: "first-time-setup", label: "after sign-up" },
  { from: "home", to: "home-why" },
  { from: "home-why", to: "home-edit" },
  { from: "home-clear", to: "home-week" },
  { from: "first-time-setup", to: "home-section" },
  { from: "home-section", to: "memory-section" },
  { from: "memory", to: "memory-people" },
  { from: "memory-people", to: "memory-person" },
  { from: "memory-person", to: "memory-fact" },
];
