import type { GlassName } from "../home/icons.tsx";
import type { LogoName } from "../setup/logos.tsx";

import type { Origin } from "./data.ts";

/**
 * Sample content for the rest of the Memory tab: the other three kinds
 * (plans, documents, places), money, what Slick did, pack history, and what
 * comes into the memory and goes out of it.
 *
 * Same life as everywhere else. Today is Saturday, December 12. Hulu was
 * cancelled on Thursday, Con Edison is due Monday, Mom lands on the 20th.
 * None of it is real.
 */

/* ---- Plans ---- */

export interface Plan {
  id: string;
  /** Day of December, or 0 for later months. */
  day: number;
  week: string;
  date: string;
  title: string;
  note: string;
  logo: LogoName;
}

export const PLANS: Plan[] = [
  { id: "raj", day: 12, week: "Sat", date: "12", title: "Call Raj at 2:00", note: "About the signed lease", logo: "whatsapp" },
  { id: "jordan", day: 12, week: "Sat", date: "12", title: "Dinner with Jordan, 7:30", note: "Kin Khao", logo: "googleCalendar" },
  { id: "maya", day: 13, week: "Sun", date: "13", title: "Maya's birthday", note: "You owe her the trip photos", logo: "whatsapp" },
  { id: "coned", day: 14, week: "Mon", date: "14", title: "Con Edison is due", note: "$86.40", logo: "gmail" },
  { id: "mom", day: 20, week: "Sun", date: "20", title: "Mom lands at 4:10 pm", note: "United 1182", logo: "whatsapp" },
  { id: "dentist", day: 0, week: "Jan", date: "6", title: "Dentist cleaning, 9:00 am", note: "Dr. Patel", logo: "gmail" },
  { id: "geico", day: 0, week: "Jan", date: "14", title: "Car insurance renews", note: "Geico, $612", logo: "gmail" },
];

/** December 2026 starts on a Tuesday. How many plans sit on each day. */
export const MONTH = {
  name: "December",
  lead: 2,
  days: 31,
  today: 12,
  busy: { 2: 1, 4: 2, 8: 1, 9: 1, 10: 2, 12: 2, 13: 1, 14: 1, 17: 1, 18: 2, 20: 1, 24: 1, 25: 2, 31: 1 } as Record<number, number>,
};

/* ---- Documents ---- */

export type DocKind = "Home" | "ID" | "Car" | "Money" | "Health";

export interface Doc extends Origin {
  id: string;
  name: string;
  kind: DocKind;
  line: string;
  /** Days until the date inside it, when it has one coming. */
  days?: number;
}

export const DOCS: Doc[] = [
  { id: "geico", name: "Geico policy", kind: "Car", line: "Renews Jan 14", days: 33, logo: "gmail", from: "Gmail" },
  { id: "lease", name: "Lease.pdf", kind: "Home", line: "Ends Feb 28, 2027", days: 78, logo: "googleDrive", from: "Google Drive" },
  { id: "passport", name: "Passport", kind: "ID", line: "Expires Aug 2029", logo: "apple", from: "Photos" },
  { id: "license", name: "Driver's license", kind: "ID", line: "Expires May 2028", logo: "apple", from: "Photos" },
  { id: "w2", name: "2025 W-2", kind: "Money", line: "From your employer, Jan 28", logo: "gmail", from: "Gmail" },
  { id: "dental", name: "Dental insurance card", kind: "Health", line: "Member ID ends 4471", logo: "gmail", from: "Gmail" },
];

/** The three with a date coming, as the page Slick read it from. [[Brackets]] mark the words. */
export const SHEETS = [
  { id: "geico", name: "Geico policy", text: "Your policy renews on [[01/14/2027]].", days: "33 days", what: "Renews Jan 14", near: 91, soon: true, logo: "gmail" },
  { id: "lease", name: "Lease.pdf", text: "This lease ends on [[February 28, 2027]].", days: "78 days", what: "Ends Feb 28", near: 79, soon: false, logo: "googleDrive" },
  { id: "passport", name: "Passport", text: "Date of expiry [[14 AUG 2029]]", days: "2 years", what: "Expires 2029", near: 14, soon: false, logo: "apple" },
] as { id: string; name: string; text: string; days: string; what: string; near: number; soon: boolean; logo: LogoName }[];

export const DOC_TOTAL = 86;

/* ---- Places ---- */

export interface Place {
  id: string;
  name: string;
  line: string;
  /** Where it sits on the map: degrees clockwise from north, and how far out (0 to 1). */
  at: [number, number];
  miles: string;
  /** Somewhere you are going soon. */
  next?: boolean;
  icon: GlassName;
  /** Which side of its dot the name sits on. */
  side?: "left" | "right";
}

export const PLACES: Place[] = [
  { id: "kin", name: "Kin Khao", line: "Tonight at 7:30, with Jordan", at: [74, 0.5], miles: "2.1 mi", next: true, icon: "dinner", side: "right" },
  { id: "suerte", name: "Suerte", line: "Sunday at 7:30, Maya's birthday", at: [318, 0.58], miles: "3.4 mi", next: true, icon: "dinner", side: "left" },
  { id: "airport", name: "Airport", line: "Dec 20, Mom lands at 4:10 pm", at: [168, 0.86], miles: "13 mi", next: true, icon: "trip", side: "right" },
  { id: "gym", name: "Gym", line: "Three mornings a week", at: [350, 0.27], miles: "0.4 mi", icon: "flame", side: "right" },
  { id: "dentist", name: "Dr. Patel", line: "Jan 6 at 9:00 am", at: [236, 0.4], miles: "1.3 mi", icon: "heart", side: "left" },
  { id: "work", name: "Office", line: "Most weekdays", at: [118, 0.62], miles: "4.2 mi", icon: "doc", side: "right" },
];

export const TRIP = { name: "Mexico City", when: "March 12 to 17", note: "Flights watched. No hotel yet." };
export const PLACE_TOTAL = 38;

/* ---- Subscriptions ---- */

export interface Sub {
  id: string;
  name: string;
  price: number;
  renews: string;
  logo?: LogoName;
  icon?: GlassName;
  /** Where its bubble sits, worked out so none overlap. Size follows the price. */
  x: number;
  y: number;
  r: number;
}

/** In the order they renew. */
export const SUBS: Sub[] = [
  { id: "netflix", name: "Netflix", price: 15.49, renews: "Dec 18", logo: "netflix", x: 69.6, y: 88.1, r: 24.8 },
  { id: "openai", name: "ChatGPT Plus", price: 20, renews: "Dec 20", logo: "openai", x: 219.9, y: 88.1, r: 28.2 },
  { id: "spotify", name: "Spotify", price: 11.99, renews: "Dec 21", logo: "spotify", x: 193.7, y: 137.1, r: 21.8 },
  { id: "audible", name: "Audible", price: 14.95, renews: "Dec 24", logo: "audible", x: 90.1, y: 37.9, r: 24.4 },
  { id: "gym", name: "Gym", price: 48, renews: "Jan 1", icon: "flame", x: 143.1, y: 88.1, r: 43.6 },
  { id: "icloud", name: "iCloud+", price: 9.99, renews: "Jan 2", logo: "icloud", x: 19.9, y: 88.1, r: 19.9 },
  { id: "youtube", name: "YouTube Premium", price: 13.99, renews: "Jan 3", logo: "youtube", x: 90.3, y: 137.4, r: 23.6 },
  { id: "duolingo", name: "Duolingo", price: 12.99, renews: "Jan 5", logo: "duolingo", x: 194.5, y: 38.3, r: 22.7 },
  { id: "dropbox", name: "Dropbox", price: 11.99, renews: "Jan 8", logo: "dropbox", x: 149.8, y: 158.3, r: 21.8 },
  { id: "notion", name: "Notion", price: 10, renews: "Jan 9", logo: "notion", x: 150.2, y: 19.9, r: 19.9 },
];

/** The one Slick thinks you could drop. */
export const UNUSED = { id: "audible", name: "Audible", since: "September", price: "$14.95" };

export const money = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;

/* ---- Bills ---- */

export interface Bill {
  id: string;
  name: string;
  when: string;
  amount: string;
  /** Days from today. */
  day: number;
  /** 0 to 1, how tall its marker stands. */
  size: number;
  icon: GlassName;
  soon?: boolean;
}

export const BILLS: Bill[] = [
  { id: "coned", name: "Con Edison", when: "Monday", amount: "$86.40", day: 2, size: 0.34, icon: "bolt", soon: true },
  { id: "rent", name: "Rent", when: "Jan 1, to Raj Shah", amount: "$1,200", day: 20, size: 1, icon: "home" },
  { id: "geico", name: "Geico", when: "Jan 14, for the year", amount: "$612", day: 33, size: 0.66, icon: "car" },
];

export const PAID = [
  { id: "rent", name: "Rent", when: "Paid Dec 1", amount: "$1,200", icon: "home" },
  { id: "coned", name: "Con Edison", when: "Paid Nov 16", amount: "$92.40", icon: "bolt" },
] as { id: string; name: string; when: string; amount: string; icon: GlassName }[];

export const BILLS_TOTAL = "$1,898.40";

/* ---- What Slick did ---- */

export type By = "you" | "own";

export interface Deed {
  id: string;
  text: string;
  when: string;
  by: By;
  logo: LogoName;
  undo?: boolean;
}

export const DEEDS: { day: string; items: Deed[] }[] = [
  {
    day: "Today",
    items: [
      { id: "receipts", text: "Filed 6 receipts under Money", when: "8:02 am", by: "own", logo: "gmail", undo: true },
      { id: "spam", text: "Blocked 4 spam texts", when: "7:40 am", by: "own", logo: "imessage" },
    ],
  },
  {
    day: "Yesterday",
    items: [
      { id: "sam", text: "Asked Sam for the $40", when: "6:15 pm", by: "you", logo: "whatsapp", undo: true },
      { id: "run", text: "Moved today's run to Sunday", when: "4:30 pm, for the rain", by: "own", logo: "googleCalendar", undo: true },
    ],
  },
  {
    day: "Earlier this week",
    items: [
      { id: "hulu", text: "Cancelled Hulu, saving $18 a month", when: "Thursday", by: "you", logo: "hulu" },
      { id: "dentist", text: "Added the dentist, Jan 6 at 9:00", when: "Thursday", by: "own", logo: "googleCalendar", undo: true },
      { id: "flight", text: "Sent Mom a flight that cost $78 less", when: "Wednesday", by: "you", logo: "whatsapp" },
    ],
  },
];

/** Dec 5 to Dec 11, Saturday to Friday: how many each day, and how many of those you approved. */
export const DEED_WEEK = {
  range: "Dec 5 to Dec 11",
  days: [
    { d: "S", all: 3, you: 1 },
    { d: "S", all: 5, you: 1 },
    { d: "M", all: 6, you: 2 },
    { d: "T", all: 4, you: 1 },
    { d: "W", all: 5, you: 2 },
    { d: "T", all: 6, you: 2 },
    { d: "F", all: 2, you: 0 },
  ],
  all: 31,
  you: 9,
  own: 22,
};

/* ---- Pack history ---- */

export interface PackRun {
  id: string;
  name: string;
  line: string;
  runs: number;
  icon: GlassName;
}

export const PACK_RUNS: PackRun[] = [
  { id: "food", name: "Food scan", line: "41 meals logged", runs: 41, icon: "food" },
  { id: "workout", name: "Workout coach", line: "8 runs planned, 1 moved for rain", runs: 8, icon: "flame" },
  { id: "bills", name: "Bills and subscriptions", line: "Cancelled Hulu, $18 a month saved", runs: 4, icon: "money" },
  { id: "trip", name: "Trip planner", line: "Mom's visit, and a cheaper flight", runs: 3, icon: "trip" },
  { id: "birthday", name: "Birthday dinner", line: "Used once, for Maya on Sunday", runs: 1, icon: "dinner" },
];

export const PACK_TOTAL = { runs: 57, back: "About 3 hours", most: "Food scan" };

/* ---- What comes in: connected apps ---- */

export interface Feed {
  id: string;
  name: string;
  logo: LogoName;
  things: number;
  /** This one has stopped and needs signing in again. */
  stale?: boolean;
}

/** The six sum to 464: the 214 people, 126 plans, 86 documents and 38 places on the Memory tab. */
export const FEEDS: Feed[] = [
  { id: "gmail", name: "Gmail", logo: "gmail", things: 168 },
  { id: "whatsapp", name: "WhatsApp", logo: "whatsapp", things: 112 },
  { id: "imessage", name: "iMessage", logo: "imessage", things: 74 },
  { id: "calendar", name: "Google Calendar", logo: "googleCalendar", things: 58 },
  { id: "contacts", name: "Contacts", logo: "apple", things: 31 },
  { id: "drive", name: "Google Drive", logo: "googleDrive", things: 21, stale: true },
];

export const FEED_TOTAL = 464;

export type AppGroup = "Mail" | "Chat" | "Work" | "Life";

export const MORE_APPS: { id: string; name: string; logo: LogoName; group: AppGroup; pro?: boolean }[] = [
  { id: "outlook", name: "Outlook", logo: "outlook", group: "Mail" },
  { id: "yahoo", name: "Yahoo Mail", logo: "yahoo", group: "Mail" },
  { id: "slack", name: "Slack", logo: "slack", group: "Chat" },
  { id: "teams", name: "Teams", logo: "teams", group: "Chat" },
  { id: "discord", name: "Discord", logo: "discord", group: "Chat" },
  { id: "messenger", name: "Messenger", logo: "messenger", group: "Chat" },
  { id: "notion", name: "Notion", logo: "notion", group: "Work" },
  { id: "dropbox", name: "Dropbox", logo: "dropbox", group: "Work" },
  { id: "github", name: "GitHub", logo: "github", group: "Work" },
  { id: "figma", name: "Figma", logo: "figma", group: "Work" },
  { id: "jira", name: "Jira", logo: "jira", group: "Work" },
  { id: "spotify", name: "Spotify", logo: "spotify", group: "Life" },
  { id: "strava", name: "Strava", logo: "strava", group: "Life" },
  { id: "uber", name: "Uber", logo: "uber", group: "Life" },
  { id: "chase", name: "Chase", logo: "chase", group: "Life", pro: true },
  { id: "paypal", name: "PayPal", logo: "paypal", group: "Life", pro: true },
];

/* ---- What goes out: other AIs ---- */

export const AREAS = ["Work", "People", "Money", "Health", "Home"] as const;
export type Area = (typeof AREAS)[number];

export const READERS: { id: string; name: string; logo: LogoName; sees: Area[] }[] = [
  { id: "chatgpt", name: "ChatGPT", logo: "openai", sees: ["Work"] },
  { id: "claude", name: "Claude", logo: "claude", sees: ["Work"] },
];

export const OTHER_AIS: { id: string; name: string; logo: LogoName }[] = [
  { id: "gemini", name: "Gemini", logo: "gemini" },
  { id: "perplexity", name: "Perplexity", logo: "perplexity" },
];

export const ACCESS_LOG: { when: string; text: string; logo: LogoName; blocked?: boolean }[] = [
  { when: "10:02", text: "Claude read 3 Work facts", logo: "claude" },
  { when: "Fri", text: "ChatGPT read 2 Work facts", logo: "openai" },
  { when: "Dec 9", text: "ChatGPT asked about People. Blocked.", logo: "openai", blocked: true },
];

/* ---- Chats: every talk with Slick ---- */

export interface Talk {
  id: string;
  /** What you said. */
  you: string;
  /** What Slick answered, in a line. */
  slick: string;
  when: string;
  /** What came of it: where the answer came from, a pack that ran, your approval. */
  notes: string[];
  /** The screen that holds the full answer, where one exists. */
  to?: string;
}

/** The latest end of the one long conversation. The talks match what Slick did that week. */
export const TALKS: { day: string; talks: Talk[] }[] = [
  {
    day: "Today",
    talks: [
      { id: "lease", you: "When does my lease end?", slick: "February 28, 2027. To move out, tell Raj by December 29.", when: "9:12 am", notes: ["From Lease.pdf"], to: "memory-ask" },
      { id: "breakfast", you: "Scan my breakfast", slick: "Oatmeal with banana, about 380 calories.", when: "8:40 am", notes: ["Food scan"] },
    ],
  },
  {
    day: "Yesterday",
    talks: [
      { id: "sam", you: "Ask Sam for the $40 he owes me", slick: "Sent on WhatsApp, after you approved the message.", when: "6:15 pm", notes: ["You approved"] },
      { id: "weekend", you: "What's on this weekend?", slick: "Call Raj at 2:00 and dinner with Jordan on Saturday. Maya's birthday on Sunday.", when: "8:05 am", notes: ["From your calendar"] },
    ],
  },
  {
    day: "Thursday",
    talks: [
      { id: "hulu", you: "Am I still paying for Hulu?", slick: "Yes, $17.99 a month, and unused for 3 months. Cancelled after your OK.", when: "7:05 pm", notes: ["Bills and subscriptions", "You approved"] },
    ],
  },
  {
    day: "Wednesday",
    talks: [
      { id: "mom", you: "Find Mom a cheaper flight", slick: "United 1182 costs $78 less and lands Dec 20 at 4:10 pm. I sent it to her after your OK.", when: "8:15 pm", notes: ["Trip planner", "You approved"] },
    ],
  },
];

export const TALK_TOTAL = 286;
export const TALK_START = "March 14";
/** Searches to try with one tap. */
export const TALK_FINDS = ["Mom", "Hulu", "Raj"];
