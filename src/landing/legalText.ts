/**
 * The words on the Privacy, Terms and Security pages.
 *
 * IMPORTANT: this is a first draft written from what the product does. It has
 * not been reviewed by a lawyer and must be before launch. Every line marked
 * `todo` is something only the company can fill in (its legal name, contact
 * address, the country whose law applies, and so on); those show on the page
 * as dashed "to be completed" notes so nobody mistakes them for final text.
 */

export type Block = string | { list: string[] } | { todo: string };

export interface LegalSection {
  id: string;
  title: string;
  blocks: Block[];
}

export interface LegalDoc {
  slug: "privacy" | "terms" | "security";
  title: string;
  summary: string;
  updated: string;
  /** The page in four or five plain lines, shown in a card at the top. */
  short: string[];
  sections: LegalSection[];
}

const UPDATED = "November 28, 2026";

export const PRIVACY: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  summary: "What SlickMemory collects, why, and the choices you have. Written to be read, not skimmed past.",
  updated: UPDATED,
  short: [
    "SlickMemory reads only the apps you connect, and only what you allow.",
    "It uses what it reads to remember people for you and to draft things for your approval.",
    "Nothing is sent, paid or posted unless you approve it first.",
    "We do not sell your personal information.",
    "You can disconnect an app, delete what it learned, or delete your account at any time.",
  ],
  sections: [
    {
      id: "who",
      title: "Who we are",
      blocks: [
        "SlickMemory is a mobile app and website that keeps one memory of the people and companies in your life, across the apps you connect, and helps you act on it. This policy explains how personal information is handled when you use it.",
        { todo: "Legal name and registered address of the company that operates SlickMemory." },
      ],
    },
    {
      id: "collect",
      title: "What we collect",
      blocks: [
        "We collect only what is needed to run the service.",
        {
          list: [
            "Account details: your name, email address and how you sign in (Apple, Google, email or a passkey).",
            "Content from the apps you connect: messages, emails, calendar events, files and contacts, limited to the apps and permissions you choose.",
            "What you ask the assistant: the requests you type or say, and the drafts made for you.",
            "Basic technical information: device type, app version and crash reports, so we can keep the app working.",
          ],
        },
      ],
    },
    {
      id: "use",
      title: "How we use it",
      blocks: [
        {
          list: [
            "To build your memory: a page for each person and company, where every fact shows the message, email or event it came from.",
            "To draft replies, reminders and other actions, which wait for your approval.",
            "To send the notifications you turned on.",
            "To keep the service secure, fix problems and improve it.",
          ],
        },
        "We do not sell your personal information, and we do not use the content of your connected apps to show you advertising.",
        { todo: "Confirm whether any customer content is used to train AI models, and say so here either way." },
      ],
    },
    {
      id: "approval",
      title: "Nothing goes out without your approval",
      blocks: [
        "SlickMemory can prepare a message, a payment, an order or a post. It cannot send one on its own. You are always shown the exact text, amount or order first, and it goes out only after you approve it.",
      ],
    },
    {
      id: "others",
      title: "Information about other people",
      blocks: [
        "Your memory naturally includes information about the people you deal with: what they wrote to you, dates that matter to them, things you promised them. We handle that information only to provide the service to you.",
        "If you believe SlickMemory holds information about you through someone else's account and you have a concern, contact us.",
      ],
    },
    {
      id: "spaces",
      title: "Personal and Work spaces",
      blocks: [
        "SlickMemory keeps two separate spaces. What is in your Personal space is never visible to your team.",
        "In a Work space, the owner of that workspace decides who on the team can see and do what.",
      ],
    },
    {
      id: "sharing",
      title: "When information is shared",
      blocks: [
        {
          list: [
            "With the apps you connect, when you approve an action that uses them (for example, sending an email you approved through your email account).",
            "With companies that help us run the service, such as hosting and AI providers, who may only use the information to provide that help.",
            "With other AI assistants, only if you choose to connect one, and only within the limits you set.",
            "When the law requires it, or to protect someone's safety or rights.",
          ],
        },
        { todo: "List the service providers that process customer information (hosting, AI models, analytics, email)." },
      ],
    },
    {
      id: "keeping",
      title: "Keeping and deleting",
      blocks: [
        "We keep your information while your account is open. You stay in control of it:",
        {
          list: [
            "Disconnect an app and SlickMemory stops reading from it.",
            "Remove a single fact, or everything it knows about a person.",
            "Delete your account, which deletes your memory.",
          ],
        },
        { todo: "How long after account deletion information is fully removed, including backups." },
      ],
    },
    {
      id: "security",
      title: "Security",
      blocks: [
        "We use technical and organisational measures to protect your information. No system is perfectly secure, and we will tell you if something happens that affects your information. More detail is on the Security page.",
      ],
    },
    {
      id: "rights",
      title: "Your choices and rights",
      blocks: [
        "Depending on where you live, you may have the right to see the information we hold about you, correct it, delete it, receive a copy, or object to how it is used. You can do most of this inside the app, and you can contact us for the rest.",
      ],
    },
    {
      id: "children",
      title: "Children",
      blocks: [
        "SlickMemory is not meant for children.",
        { todo: "Minimum age to use the service (commonly 13 or 16, depending on the country)." },
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        "If we change this policy in a way that matters, we will tell you in the app or by email before the change takes effect. The date at the top shows when it was last updated.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        "Questions about privacy are welcome.",
        { todo: "Privacy contact email, and the data protection officer or representative if one is required." },
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  slug: "terms",
  title: "Terms of Service",
  summary: "The agreement between you and SlickMemory: what we provide, and what we ask of you.",
  updated: UPDATED,
  short: [
    "You decide which apps SlickMemory can read.",
    "It drafts; you approve. What you approve is sent in your name.",
    "It can be wrong. Read a draft before you approve it.",
    "It gives information, not financial, legal or medical advice, and never holds your money.",
    "You can stop using it and delete your account at any time.",
  ],
  sections: [
    {
      id: "agree",
      title: "Agreeing to these terms",
      blocks: [
        "By creating an account or using SlickMemory, you agree to these terms. If you use it for a company, you agree on that company's behalf and confirm you are allowed to.",
      ],
    },
    {
      id: "service",
      title: "What SlickMemory does",
      blocks: [
        "SlickMemory keeps one memory of the people and companies you deal with, built from the apps you connect. You can ask it questions and ask it to prepare actions. It carries out an action only after you approve it.",
      ],
    },
    {
      id: "account",
      title: "Your account",
      blocks: [
        {
          list: [
            "Give accurate details when you sign up, and keep them up to date.",
            "Keep your sign-in safe. You are responsible for what happens in your account.",
            "Tell us quickly if you think someone else has got in.",
          ],
        },
      ],
    },
    {
      id: "apps",
      title: "Connecting your apps",
      blocks: [
        "When you connect an app, you allow SlickMemory to read from it within the permissions you grant. Only connect accounts you are entitled to use.",
        "Those apps are run by other companies under their own terms. We are not responsible for them.",
      ],
    },
    {
      id: "approvals",
      title: "Approvals and actions",
      blocks: [
        "SlickMemory shows you the exact message, amount or order before anything happens. When you approve it, it is sent in your name and you are responsible for it, just as if you had written it yourself.",
        "The assistant uses AI and can make mistakes: a wrong date, a wrong person, a wrong tone. Read what you are approving.",
      ],
    },
    {
      id: "advice",
      title: "Information, not advice",
      blocks: [
        "Anything SlickMemory tells you about money, investments, contracts, health or similar matters is general information. It is not financial, legal, tax or medical advice. SlickMemory never holds your money.",
      ],
    },
    {
      id: "use",
      title: "Using it fairly",
      blocks: [
        "Please do not:",
        {
          list: [
            "Break the law, or help anyone else to.",
            "Send spam, or harass, deceive or impersonate people.",
            "Connect or read accounts that are not yours to use.",
            "Try to break, overload or copy the service.",
          ],
        },
      ],
    },
    {
      id: "plans",
      title: "Plans and payment",
      blocks: [
        "SlickMemory has a free plan and paid plans. Paid plans are billed in advance and renew until you cancel. You can cancel at any time, and the plan runs to the end of the period you paid for.",
        { todo: "Final plan names and prices, refund rules, and how price changes are announced." },
      ],
    },
    {
      id: "content",
      title: "Your content",
      blocks: [
        "What you bring into SlickMemory stays yours. You give us permission to store and process it only so we can provide the service to you.",
      ],
    },
    {
      id: "ours",
      title: "Our service",
      blocks: [
        "The app, its design and its software belong to us. These terms let you use them; they do not hand them over.",
      ],
    },
    {
      id: "ending",
      title: "Ending things",
      blocks: [
        "You can stop using SlickMemory and delete your account whenever you like. We may suspend or close an account that breaks these terms or puts other people at risk, and we will tell you why unless the law prevents it.",
      ],
    },
    {
      id: "liability",
      title: "Our responsibility to you",
      blocks: [
        "We work hard to keep SlickMemory reliable, but we provide it as it is and cannot promise it will always be available or free of errors.",
        { todo: "Warranty disclaimer and limits on liability, drafted by a lawyer for the countries the app launches in." },
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      blocks: [
        "If we change these terms in a way that matters, we will tell you before the change takes effect. If you keep using SlickMemory after that, the new terms apply.",
      ],
    },
    {
      id: "law",
      title: "Which law applies",
      blocks: [{ todo: "The country or state whose law governs these terms, and where disputes are settled." }],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [{ todo: "Legal contact email and postal address." }],
    },
  ],
};

export const SECURITY: LegalDoc = {
  slug: "security",
  title: "Security",
  summary: "An assistant that knows this much has to earn it. These are the rules SlickMemory is built on.",
  updated: UPDATED,
  short: [
    "Nothing is sent, paid or posted without your approval.",
    "You choose which apps it reads, and can disconnect any of them.",
    "Personal and Work are separate. Your team never sees Personal.",
    "Every fact shows where it came from.",
  ],
  sections: [
    {
      id: "approval",
      title: "Built around your approval",
      blocks: [
        "The assistant prepares; it does not act alone. Before any message, payment, order or post goes out, you see the exact text or amount and approve it. Money actions ask for Face ID as well.",
      ],
    },
    {
      id: "control",
      title: "You choose what it reads",
      blocks: [
        "SlickMemory reads only the apps you connect, within the permissions you grant. Disconnect an app and it stops reading from it.",
      ],
    },
    {
      id: "spaces",
      title: "Personal and Work never mix",
      blocks: [
        "The two spaces are kept apart, and the line between them is always visible in the app. What is in Personal is never visible to your team. In a Work space, the owner decides who can see and do what.",
      ],
    },
    {
      id: "sources",
      title: "Every fact has a source",
      blocks: [
        "Nothing in your memory is a guess you cannot check. Each fact links back to the message, email or event it came from, so you can see for yourself.",
      ],
    },
    {
      id: "people",
      title: "Careful with who is who",
      blocks: [
        "A name alone is never enough to treat two people as the same person. When SlickMemory does join two records, you can undo it.",
      ],
    },
    {
      id: "ai",
      title: "Other AI assistants",
      blocks: [
        "You can let another AI assistant read your memory. That is always your choice, and the connection is limited to what you allow.",
      ],
    },
    {
      id: "money",
      title: "Your money stays where it is",
      blocks: [
        "SlickMemory can help you see and act on money matters, but it never holds your money, and what it tells you is information, not advice.",
      ],
    },
    {
      id: "technical",
      title: "Technical safeguards",
      blocks: [
        { todo: "How information is encrypted, where it is stored, who can access it, and any independent audits. To be written with the engineering team." },
      ],
    },
    {
      id: "report",
      title: "Reporting a problem",
      blocks: [
        "If you find a security problem, please tell us so we can fix it.",
        { todo: "Security contact email." },
      ],
    },
  ],
};

export const LEGAL_DOCS = [PRIVACY, TERMS, SECURITY];
