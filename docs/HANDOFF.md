# Handoff: where the work stands

Last updated 2026-12-17. `CLAUDE.md` holds the standing rules; this file holds the current state. Update the date and the sections below when things change.

## Done

**Board and tooling**
- 47 screens on the board in sections with named sub sections (framed groups with a name tab; sidebar dividers).
- Zoom speed-ups: board stretched as a picture while moving, off-screen screens skipped, glass blur off below 50% zoom. The designer has not yet confirmed it feels smooth.
- Ready for dev marks (like Figma): green badge on the board, side panel, toolbar and full-screen view; "Ready for dev" filter in the panel. Editable only in dev; read-only on the live site.
- Design system page at `/studio/system`: colour, type, spacing, shape, light, icons, 14 live components each mapped to its HeroUI Native component, built-by-hand list, motion, accessibility.
- README rewritten for the developer. Component baseline page removed.

**Screens**
- Getting in (10): splash, welcome, your number, text code, username, welcome back, log-in code, bringing your memory, unlock, new sign-in alert. **All 10 are marked Ready for dev.**
- First-time setup (6): promise, pick apps, building memory, what I found, Face ID, notifications.
- Home: home, why this, edit reply, pay with Face ID, all clear, your week.
- Memory (16): hub, people, one person, one fact, ask your past, new this week, plans, documents, places, subscriptions, bills, what Slick did, chats, pack history, connected apps, sharing.
- "Home · earlier directions" is old work, hidden on the live site, not to be built.

**Landing page**
- Sections in order: hero, apps strip, steps, features, control, packs, pricing, privacy ("Your life is yours. Not ours."), FAQ, download.
- Privacy now has six equal cards around the lock. The last row is "Your choice of AI" and "A fair price where you live", with no model names or country prices (the designer rejected showing those).

**Handover to the developer**
- The designer sends the board link, design system link and repo link, sets the build order and runs the walkthrough themselves.
- Everything above is pushed. Working tree was clean at the last push (`a09528c`).

**Website pages (decided 2026-12-17, not pushed)**
- `/waitlist` (`src/landing/Join.tsx`): Slick's face with soft waves and dotted orbits (`Beacon`), the form, three numbered steps. Joining ticks step 1.
- `/about` (`src/landing/About.tsx`): 1 Gathering (real app logos drift into Slick on scroll; the designer loved this, "expect more like this"), 2 three lit numerals, 3 the vault (lock, two orbits, four promises pinned to the ring), 4 waitlist on moving silk. The "people" section is built but hidden (`SHOW_PEOPLE`) until the company supplies names and real photos.
- Shared frame in `src/landing/Page.tsx`; styles in `src/landing/pages.css`.
- Designer feedback to remember: no rows of icon-plus-text cards (overused), no flat pitch-black sections; real multi-colour logos from `src/screens/setup/logos.tsx`, never the one-colour simple-icons marks.
- Also done: price switch padding on phones, hero note removed, hero silk moves faster, footer About link and back-to-top arrow, scrollbar no longer vanishes when clicked, join confirmation pop, weekly card no longer overlaps its text on phones, policy page glow fades at the sides.
- Logos: every app logo on the website now comes from `src/screens/setup/logos.tsx` (full colour), or is a one-colour mark in its brand colour where that is the real logo (HubSpot, QuickBooks, Telegram). Zoom was swapped for Slack in the strip (its wordmark was unreadable small). Still one-colour: footer social icons and the Google Play badge; the colour versions are not in the project.

## Not built yet

In the agreed order: **Slick chat, Packs, Vibe, lock screen, Profile.** Brief for each is in the mockup PDFs (see the memory note on viewing PDFs) and `docs/mockup-outline.txt`.

Because Slick chat does not exist, some things lead nowhere: other talks in Chats, pack rows, "Add your own", the Slick button in the bottom bar.

## Open items and decisions waiting

- **Repo visibility.** The repo is public but was meant to be private. The designer has not decided. A personal-account repo has no read-only collaborator role; public with no collaborator is the only true read-only setup.
- **Hide the marking buttons on other computers.** Offered (a private, uncommitted settings file); not confirmed, not built.
- **States** (loading, empty, error, offline, permission prompts): set aside by the designer for now.
- **Other phone sizes and Android:** not decided. Everything is 390 x 844.
- **Motion timings** for the developer beyond what the design system lists.
- **Assets folder** for the developer (logo files, app icon, splash, fonts, licences): not made.
- Raj's and Mom's photos hot-link Unsplash. Ask before downloading them into `public/avatars/`.
- Plans tile on the Memory hub sits under the "What Slick did" title, which does not quite fit.
- Back from "Ask your past" (opened from Chats) returns to Memory, not Chats.
- Design system side list highlights "Accessibility" a little early near the bottom.
- HeroUI Native component names in the design system come from `docs/native-rulebook.md`, matched by name; not re-verified against the live HeroUI tools.
- Landing: the waitlist form (hero, closing section, `/waitlist` page) now has a consent box but still saves nothing; legal pages (Privacy, Terms) are unreviewed drafts; the Security page is removed; plan prices are samples.
- Jira (manishghimire2012.atlassian.net, project SM, board 36): Sprint 1 holds only landing and sign-up/log-in work. The landing stories are being merged into one main Landing page story plus one story per extra page; replaced stories are titled "[To be Deleted]".
- The last two privacy cards are about choice and price, not privacy. The designer was told; no change asked.

## How the designer reviews

They open the live site or `localhost:5173`, look, and reply with a short list of what is wrong, often with screenshots. Fix exactly those, verify with measurements, commit, and report in a few plain lines. Ask before pushing.
