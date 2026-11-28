# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Stack

Decided by the user before init:

- **Design prototype (this repo):** React 19 + Vite + Tailwind CSS v4 + HeroUI v3 (`@heroui/react`), previewed in a browser at phone size. This repo is a design deliverable and handoff spec, not the shipping app.
- **Shipping app (built by developers, not here):** React Native with HeroUI Native, on iPhone and Android.
- **Binding rule:** screens use only HeroUI web components that also exist in HeroUI Native, so every screen can be rebuilt natively. Mobile-only pieces with no web equivalent get a web stand-in that matches Native's version. See `docs/native-rulebook.md`.

## Users

**Primary: individuals managing their own life.** Confirmed by the user ("Individuals first"). They deal with many people across many apps (email, chat, calendar, payments) and lose track of promises, dates, replies, and money owed.

**Secondary: small-business owners and their staff**, who use the Work space for the same job at company scale. The mockups use a real-estate agency and a marketing agency as examples.

## Product Purpose

SlickMemory keeps one memory of every person and company across the user's connected apps, lets the user ask or tell an assistant to do anything with it, and acts only after the user approves the exact action.

Success for the user: nothing owed, promised, or waiting on them is forgotten, and no message, payment, or post goes out that they did not approve.

## Positioning

The memory is organised around **people and companies**, not around apps or documents, and every fact shown carries its source. Actions are gated by explicit approval of the exact text or order, with per-pack limits.

## Operating Context

- **Two spaces:** Personal and Work. Personal memory is never visible to the team.
- **Connected apps** are the source of everything: the mockups name Gmail, WhatsApp, Calendar, Drive, Contacts, QuickBooks, HubSpot, Schwab, Klaviyo and others.
- **Approval moments** include Face ID for money actions and an approvals inbox for drafted messages.
- Used on a phone, often briefly: checking who needs a reply, approving a draft, asking a question.

## Capabilities and Constraints

Capabilities shown in the mockup file (`docs/mockup-outline.txt`). The user supplied that file as **background only**, to explain what the app is about. Its screens, navigation, and layouts are not a spec: the user considers them incomplete and will define the app's own screens. Treat this list as what the product can do, never as a screen list:

- Sign-in (passkey, Apple, Google, email), choose Personal / Work / both, connect apps.
- Home with "people who need you today" (promises, dates, replies) and a drafts-waiting banner.
- Assistant: any request by text or voice; answers cite sources; shows a plan or order preview before acting.
- Daily plan built from calendar and memory; people-linked reminders; smart scheduling.
- Domain packs (Money Radar, Career, Investing, Travel and more): ready-made skills, apps, and safety limits for one part of life.
- People memory: auto-created profiles, "what we know" with a source per fact, open promises, timeline, duplicate review.
- Work space: company brain, ask the company, owner brief, approvals, AI teammates, workflows, multi-agent teams, App Hub, campaigns, team access.
- Other AIs (ChatGPT, Claude, Gemini) can read the memory through a scoped connection.

Constraints:

- **Dark mode only** (confirmed). The app has no light theme.
- **One shared visual language on iPhone and Android** (confirmed). Per-OS differences are limited to system behaviour: safe areas, back gesture, keyboard, and system permission or biometric sheets.
- Finance answers are information only, not advice; the product never holds the user's money.
- A name alone never links two people; merges can be undone.

Terminology used in the product: Memory, Pack, Approval, Promise, Source, Space (Personal / Work), AI teammate, Workflow, Owner Brief.

Open decisions:

- **The app's screen list and navigation.** Nothing is decided: which screens exist, which tabs the app has, and which screens to design first are all to be worked out with the user from information they will provide. The mockup's five tabs (Home, Ask, People, Approvals, Memory) are not binding.
- Whether any desktop screens are part of this design work.
- Pricing and plan names (the mockups mention Free, Pro, and Business) are unconfirmed.

## Brand Commitments

- Product name: **SlickMemory**.
- No logo, brand colours, fonts, or voice guidelines have been supplied. The mockup file's dark theme, blue and teal accents, and typefaces are placeholders, not commitments.

## Evidence on Hand

- `docs/mockup-outline.txt`: the text of the user's original mockup file, kept as background reading only.
- All names, figures, and companies in the mockups (Alex Morgan, Brightside Realty, Acme, dollar amounts) are sample data.
- No real user research, testimonials, metrics, or brand assets exist yet. Do not invent any.

## Product Principles

1. **People first.** Every screen answers "who needs me, and about what?" before anything else.
2. **Nothing happens without a yes.** Show the exact text, amount, or order before acting, and make approving it the clearest thing on the screen.
3. **Every fact shows its source.** The user can always see where a claim came from.
4. **Personal stays personal.** The boundary between Personal and Work is always visible and never leaks.
5. **Plain words.** Describe what will happen in everyday language, not system terms.
