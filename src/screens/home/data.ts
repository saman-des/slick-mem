/**
 * Sample content shared by the three Home explorations, so the designs can be
 * compared like for like. None of it is real, and none of it is final.
 */

export type TagKind = "promise" | "date" | "reply";

export interface Person {
  id: string;
  name: string;
  initials: string;
  /** Two colours for the avatar disc, used behind an icon or while a photo loads. */
  tone: [string, string];
  /** Portrait photo. Companies have none and show a glass icon instead. */
  photo?: string;
  reason: string;
  source: string;
  tag: TagKind;
  /** The one thing to do about it, as a button label. */
  action: string;
}

export const TAG_LABEL: Record<TagKind, string> = {
  promise: "Promise",
  date: "Date",
  reply: "Reply",
};

export const user = { first: "Alex", initials: "AM", photo: "/avatars/alex.jpg" };

export const today = { long: "Saturday, November 28", short: "Sat, Nov 28" };

export const people: Person[] = [
  {
    id: "jordan",
    name: "Jordan",
    initials: "J",
    tone: ["#5EEAD4", "#2563EB"],
    photo: "/avatars/jordan.jpg",
    reason: "You promised the trip photos",
    source: "WhatsApp",
    tag: "promise",
    action: "Send the photos",
  },
  {
    id: "maya",
    name: "Maya",
    initials: "M",
    tone: ["#FDBA74", "#E11D74"],
    photo: "/avatars/maya.jpg",
    reason: "Birthday in 9 days. She mentioned a cookbook",
    source: "Calendar",
    tag: "date",
    action: "Find a gift",
  },
  {
    id: "parkview",
    name: "Parkview Apts",
    initials: "P",
    tone: ["#8FB4FF", "#2B3FD6"],
    reason: "Lease renewal is due Dec 1",
    source: "Gmail",
    tag: "reply",
    action: "Draft a reply",
  },
];

export const others = [
  { id: "lisa", name: "Lisa", initials: "L", tone: ["#F9A8D4", "#7C3AED"] as [string, string], photo: "/avatars/lisa.jpg" },
  { id: "sam", name: "Sam", initials: "S", tone: ["#BEF264", "#0D9488"] as [string, string], photo: "/avatars/sam.jpg" },
];

export const draft = {
  to: "Parkview Apts",
  channel: "Gmail",
  text: "Hi, I'd like to renew the lease for another 12 months at the current rate. Could you send the paperwork this week?",
  count: 2,
};

export const events = [
  { time: "12:30", title: "Lunch with Jordan", note: "Bring the trip photos" },
  { time: "3:00", title: "Two free hours", note: "Good time for Maya's gift" },
  { time: "7:00", title: "Family dinner", note: "Leave by 6:30" },
];

export const stats = {
  needYou: 3,
  moneyFound: "$412",
  memoryPeople: "1,284",
  apps: 5,
  /** How many people needed you on each day this week, Sunday first. */
  week: [2, 4, 1, 3, 5, 2, 3],
  todayIndex: 6,
};

export const suggestions = ["Reply to Parkview", "Gift ideas for Maya", "Chase Lisa's invoice"];
