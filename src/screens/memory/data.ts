import type { GlassName } from "../home/icons.tsx";
import type { LogoName } from "../setup/logos.tsx";

import { MEMORY } from "../setup/Tally.tsx";

/**
 * Sample content for the Memory tab. It is the same life as Home and setup:
 * Raj and the lease, Maya's birthday, Mom's flight, the $1,200 rent. The four
 * counts are the ones "Building your memory" counted up during setup.
 * None of it is real.
 */

/* ---- The four kinds of memory ---- */

export interface Kind {
  id: "people" | "chats" | "documents" | "places";
  label: string;
  count: number;
  icon: GlassName;
  /** The screen it opens, once that screen exists. */
  to: string;
}

const count = (name: string) => MEMORY.find((m) => m.name === name)?.total ?? 0;

/** Plans sit lower on the tab, in their own tile. */
export const PLAN_COUNT = count("Plans");

export const KINDS: Kind[] = [
  { id: "people", label: "People", count: count("People"), icon: "people", to: "memory-people" },
  { id: "chats", label: "Chats", count: 286, icon: "chat", to: "memory-chats" },
  { id: "documents", label: "Documents", count: count("Documents"), icon: "doc", to: "memory-documents" },
  { id: "places", label: "Places", count: count("Places"), icon: "place", to: "memory-places" },
];

/* ---- Where a fact came from ---- */

export interface Origin {
  /** The app's real logo. */
  logo?: LogoName;
  /** Used when it did not come from one app. */
  icon?: GlassName;
  /** "WhatsApp · Nov 28" */
  from: string;
}

/* ---- People ---- */

export type Owe = "you-owe" | "owes-you" | "reach-out";

export const OWE_LABEL: Record<Owe, string> = {
  "you-owe": "You owe",
  "owes-you": "Owes you",
  "reach-out": "Reach out",
};

export interface Person {
  id: string;
  name: string;
  first: string;
  photo: string;
  line: string;
  owe?: Owe;
  /** 0 to 1: how recently you talked. Drawn as the ring round the photo. */
  close: number;
}

/**
 * Two portraits are loaded from Unsplash until they are saved into
 * public/avatars with the others.
 */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=240&h=240&fit=facearea&facepad=2.6&q=80`;

export const PEOPLE: Record<string, Person> = {
  raj: {
    id: "raj",
    name: "Raj Shah",
    first: "Raj",
    photo: unsplash("1629425733761-caae3b5f2e50"),
    line: "The signed lease, by Friday",
    owe: "you-owe",
    close: 0.9,
  },
  maya: {
    id: "maya",
    name: "Maya Lopez",
    first: "Maya",
    photo: "/avatars/maya.jpg",
    line: "The trip photos, before Sunday",
    owe: "you-owe",
    close: 0.8,
  },
  mom: {
    id: "mom",
    name: "Mom",
    first: "Mom",
    photo: unsplash("1566616213894-2d4e1baee5d8"),
    line: "Talked yesterday · lands Dec 20",
    close: 0.96,
  },
  jordan: {
    id: "jordan",
    name: "Jordan Tate",
    first: "Jordan",
    photo: "/avatars/jordan.jpg",
    line: "Dinner tonight, 7:30 at Kin Khao",
    close: 0.84,
  },
  sam: {
    id: "sam",
    name: "Sam Jones",
    first: "Sam",
    photo: "/avatars/sam.jpg",
    line: "$40 for the concert tickets",
    owe: "owes-you",
    close: 0.5,
  },
  lisa: {
    id: "lisa",
    name: "Lisa Park",
    first: "Lisa",
    photo: "/avatars/lisa.jpg",
    line: "Not talked in 6 weeks",
    owe: "reach-out",
    close: 0.14,
  },
};

export const NEEDS_YOU = [PEOPLE.raj, PEOPLE.maya];
export const CLOSE = [PEOPLE.mom, PEOPLE.jordan, PEOPLE.sam, PEOPLE.lisa];

/* ---- One person: Raj ---- */

export const RAJ = {
  role: "Landlord",
  apps: ["gmail", "whatsapp", "apple"] as LogoName[],
  appsLine: "One person across 3 apps",
  youOwe: { what: "Signed lease", when: "by Friday" },
  heOwes: { what: "Fix the bathroom fan", when: "since Nov 20" },
  facts: [
    { id: "rent", text: "Rent goes to $1,260 in March", logo: "whatsapp", from: "WhatsApp · Nov 28" },
    { id: "lease", text: "Lease ends Feb 28, 2027", logo: "googleDrive", from: "Lease.pdf · page 1" },
    { id: "calls", text: "Prefers calls after 1 pm", icon: "phone", from: "Learned from 6 calls" },
  ] as ({ id: string; text: string } & Origin)[],
  recent: [
    { when: "Fri", text: "Asked again for the signed lease", logo: "whatsapp" },
    { when: "Dec 1", text: "You paid December rent, $1,200", logo: "chase" },
    { when: "Nov 28", text: "Said rent goes up in March", logo: "whatsapp" },
  ] as { when: string; text: string; logo: LogoName }[],
};

/* ---- One fact: the rent ---- */

export const RENT = {
  title: "Rent goes up to $1,260 in March",
  was: { value: "$1,200", from: "Lease.pdf · page 2", since: "Since Mar 2026" },
  now: { value: "$1,260", from: "WhatsApp · Nov 28", since: "From Mar 2027" },
  change: "+$60 a month",
  said: "Heads up, rent will be $1,260 from March 1.",
  saidWhen: "WhatsApp · Nov 28, 6:12 pm",
  usedIn: ["Home reminders", "Bills pack"],
};

/* ---- Ask your past ---- */

export const ASK = {
  question: "When does my lease end?",
  answer: "February 28, 2027",
  note: ["To move out, tell Raj by ", "December 29", ". The lease asks for 60 days' notice."],
  track: [
    { label: "Today", date: "Dec 12" },
    { label: "Tell Raj by", date: "Dec 29" },
    { label: "Lease ends", date: "Feb 28" },
  ],
  gap: ["17 days", "61 days"],
  doc: "Lease.pdf",
  proof: [
    { page: "Page 1", text: "This lease ends on [[February 28, 2027]]." },
    { page: "Page 4", text: "Tenant shall give [[60 days' written notice]]." },
  ],
  remind: "Remind me Dec 22",
};

export const SUGGESTIONS = ["When does my lease end?", "When does Mom land?", "What did I spend on Uber in March?"];

/* ---- New this week: facts to keep, fix or forget ---- */

export interface Learned extends Origin {
  id: string;
  fact: string;
  /** The words it was read from. [[Double brackets]] mark the part Slick took the fact from. */
  quote: string;
}

export const LEARNED: Learned[] = [
  {
    id: "insurance",
    logo: "gmail",
    from: "Geico renewal notice · Dec 8",
    fact: "Car insurance renews January 14 for $612",
    quote: "Your policy renews on [[01/14/2027]]. Premium: [[$612.00]]",
  },
  {
    id: "flight",
    logo: "whatsapp",
    from: "Mom · Dec 9",
    fact: "Mom lands December 20 at 4:10 pm",
    quote: "Booked! United 1182, [[landing at 4:10 on the 20th]].",
  },
  {
    id: "tickets",
    logo: "whatsapp",
    from: "Sam · Dec 7",
    fact: "Sam owes you $40",
    quote: "I'll [[pay you back the 40]] for the tickets this week.",
  },
  {
    id: "gift",
    logo: "imessage",
    from: "Maya · Dec 6",
    fact: "Maya wants a cookbook for her birthday",
    quote: "Honestly all I want is [[that new Ottolenghi cookbook]].",
  },
  {
    id: "dentist",
    logo: "gmail",
    from: "Dr. Patel's office · Dec 10",
    fact: "Dentist cleaning on January 6 at 9:00 am",
    quote: "Your appointment is confirmed for [[Jan 6 at 9:00 AM]].",
  },
];

/**
 * How the review went. Kept outside the screens so the Memory tab can show it
 * afterwards. `carry` is set only on the way back from the review, so opening
 * Memory any other way (the screen list, the arrows) shows the week unchecked.
 */
export const review = { kept: 0, fixed: 0, forgotten: 0, carry: false };

/* ---- The rest of the Memory tab ---- */

export const MONEY = {
  monthly: "$169",
  subs: 10,
  /** Monthly subscription spend, July to December. The last one is this month. */
  months: [152, 158, 169, 187, 187, 169],
  note: "$18 less since Hulu went",
  bills: [
    { who: "Con Edison", when: "Monday", amount: "$86.40" },
    { who: "Geico", when: "Jan 14", amount: "$612" },
  ],
};

export const DONE = { total: 142, week: 31, since: "since March" };

export const SHARING = { apps: ["openai", "claude"] as LogoName[], line: "ChatGPT and Claude", scope: "Work only" };
