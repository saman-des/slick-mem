import type { LogoName } from "../setup/logos.tsx";
import type { GlassName } from "./icons.tsx";

/**
 * One sample day, shared by Home and the screens that open from it, so the
 * same people and facts show up everywhere. None of it is real.
 */

export interface Source {
  text: string;
  from: string;
  logo: LogoName;
}

export interface Decision {
  id: "reply" | "book" | "pay";
  /** The app it came from, shown as that app's real logo. */
  logo?: LogoName;
  /** Used when it did not come from one app. */
  icon?: GlassName;
  where: string;
  ask: string;
  detail: string;
  quote?: boolean;
  /** A line under the buttons, for rules the user should always see. */
  rule?: string;
  no: string;
  mid?: string;
  yes: string;
  /** "Why this?": why now, what Slick looked at, and why it is asking first. */
  why: string;
  checked: Source[];
  limit: string;
}

export const DRAFT = "Hi Raj, signed lease attached. Can you fix the bathroom fan next week?";

export const DECISIONS: Decision[] = [
  {
    id: "reply",
    logo: "whatsapp",
    where: "Reply to Raj · WhatsApp",
    ask: "Send Raj the signed lease?",
    detail: DRAFT,
    quote: true,
    no: "Skip",
    mid: "Edit",
    yes: "Send",
    why: "You promised Raj the signed lease by Friday. He asked again yesterday.",
    checked: [
      { text: "Lease.pdf is signed", from: "Google Drive · Dec 9", logo: "googleDrive" },
      { text: "The fan broke Nov 20. Raj said “next week”", from: "WhatsApp · Nov 21", logo: "whatsapp" },
    ],
    limit: "Messages always wait for your OK.",
  },
  {
    id: "book",
    icon: "plan",
    where: "Maya's birthday · Sunday",
    ask: "Book Suerte, 7:30 for 4?",
    detail: "No deposit, free to cancel until Saturday.",
    no: "Skip",
    mid: "Change",
    yes: "Book it",
    why: "Maya's birthday is Sunday and nothing is booked yet. The 7:30 tables are going.",
    checked: [
      { text: "Maya said she loved Suerte", from: "WhatsApp · May 14", logo: "whatsapp" },
      { text: "All four of you are free Sunday evening", from: "Google Calendar", logo: "googleCalendar" },
    ],
    limit: "Bookings always wait for your OK.",
  },
  {
    id: "pay",
    logo: "chase",
    where: "Con Edison · due Monday",
    ask: "Pay Con Edison, $86.40?",
    detail: "From Chase checking ••4821. That's $6 less than last month.",
    rule: "Money always needs Face ID.",
    no: "Not yet",
    yes: "Review and pay",
    why: "The bill is due Monday. Paying today avoids the $5 late fee.",
    checked: [
      { text: "The $86.40 bill arrived", from: "Gmail · Dec 8", logo: "gmail" },
      { text: "Checking has enough to cover it", from: "Chase · today", logo: "chase" },
    ],
    limit: "Money always waits for your OK and Face ID.",
  },
];

export const REMINDERS = [
  { time: "2:00", title: "Call Raj", note: "The lease is due Friday" },
  { time: "Sun", title: "Maya's birthday", note: "You owe her the trip photos" },
];

export const LATER = [
  { time: "7:30", title: "Dinner with Jordan", note: "Kin Khao" },
  { time: "Dec 20", title: "Mom lands at 4:10 pm", note: "United 1182, confirmed" },
];

/** What Slick did without asking, because the user allowed it. */
export const HANDLED = 7;

export const WEEK = {
  range: "Dec 5 to Dec 11",
  short: "4 hours back · $96 saved · 23 spam blocked",
  stats: [
    { value: "4h 10m", label: "time back", lead: true },
    { value: "$96", label: "saved" },
    { value: "31", label: "things handled" },
    { value: "23", label: "spam blocked" },
  ],
  highlights: [
    { title: "Cancelled Hulu, unused for 3 months", note: "Saves $18 a month" },
    { title: "Moved your run around Saturday's rain", note: "Still 3 runs this week" },
    { title: "Found Mom a cheaper flight", note: "Saved $78" },
  ],
};

/**
 * How far through today's decisions the user is. Kept outside the screens so
 * it survives moving between Home and the screens that open from it.
 *
 * `carry` is set only by those screens on their way back to Home. Opening Home
 * any other way (the screen list, the arrows, after setup) starts the day over.
 */
export const progress = { made: 0, yeses: 0, carry: false };

export function settle(yes: boolean) {
  progress.made = Math.min(progress.made + 1, DECISIONS.length);
  if (yes) progress.yeses += 1;
}

/** Back to Home, keeping today's progress. */
export function backHome(nav: { go: (id: string) => void }) {
  progress.carry = true;
  nav.go("home");
}
