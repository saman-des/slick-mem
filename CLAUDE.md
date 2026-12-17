# SlickMem designs

Clickable screen designs for the SlickMem mobile app, built as code (React + HeroUI v3 web) instead of Figma, plus the marketing landing page. This is a design deliverable handed to a mobile developer, who rebuilds it in React Native with HeroUI Native. It is not the shipping app.

Current state, open items and what is next: read `docs/HANDOFF.md` at the start of a session. Update it before ending a long session.

## Who you are working with

- A UI/UX designer, not a developer. They often dictate by voice, so messages can be loose; read for intent.
- Answer short and plain. No jargon, no code unless asked. Lead with what changed and what they need to do.
- They judge by eye. A visible flaw (off-centre icon, unequal halves, cut text) costs trust fast.

## Rules that always apply

- **Commit locally; push only when told.** Pushing updates the live site. Ask before each push.
- **Measure before showing.** Check centring, equal sizes, cut text and sideways overflow in the browser with numbers, then screenshot. Do not show work you only eyeballed.
- **Real logos only.** Never draw or stand in for a brand mark. Use the real one, dark-mode version (`src/screens/setup/logos.tsx`). No model or brand names invented for show.
- **Avatars are real photos**, never initials (`public/avatars/`).
- **No eyebrow labels** or filler text above titles. Every word on a screen must earn its place.
- **Each screen needs one crafted visual idea**, coherent with the rest. Plain tiles and lists read as boring. But keep it clean: no skeuomorphic paper, no squished bars.
- **Look:** dark only, Manrope only, glowing gradients, lit glass, full pills. Light stays inside its own card; cast shadows are plain dark.
- **Only HeroUI components that also exist in HeroUI Native** (`docs/native-rulebook.md`). The landing page is exempt.
- **The product owner's mockups are a brief for content and flow, not for look.** Do not copy them screen for screen. The designer decides which screens get built.
- **Balance.** Side-by-side cards need matching text length and height.
- When asked for options, give real alternatives, and never show invented prices or product names as if decided.

## Commands

```
npm run dev      # already running on http://localhost:5173 in most sessions; do not start a second one
npx tsc -b       # type-check; run before every commit
npm run build    # must pass before every commit
```

Do not run `prettier --write` without `--print-width 120`; the default reflows files to 80 columns.

## Where things are

| Path | What |
|---|---|
| `src/data/board.tsx` | Every section and screen: `{ id, title, row, element }`. `row` is the sub section. `id` is the address. |
| `src/data/ready.json`, `hidden.json` | Screens marked Ready for dev / hidden. Written by the board in dev. The designer marks ready, never you. |
| `src/screens/auth/` | Getting in: splash, welcome, sign up, log in, code, username |
| `src/screens/setup/` | First-time setup; real app logos in `logos.tsx` |
| `src/screens/home/` | Home; `Dock.tsx` bottom bar; `icons.tsx` (`Glass`); `parts.tsx` (`Press`); `home.css` shared tokens |
| `src/screens/memory/` | Memory tab; sample content in `data.ts` and `more.ts` |
| `src/pages/System.tsx` | Design system page (`/studio/system`): keep it true when tokens or components change |
| `src/board/` | The board: `Board.tsx`, `useViewport.ts` (pan/zoom), `layout.ts`, `nav.tsx` (`useBoardNav`) |
| `src/landing/` | Marketing site (`/`): `Landing.tsx`, `Bento`, `Steps`, `More`, `Close`, `landing.css` |
| `README.md` | Written for the developer. Keep it current. |

Addresses: `/` landing, `/studio` board, `/studio/s/<id>` one screen (clickable), `/studio/system` design system.

## Building a screen

1. Add the component under `src/screens/<section>/`, styles in that folder's `.css`.
2. Register it in `src/data/board.tsx` with an `id`, `title` and `row`.
3. Wrap pressable things in `Press`; wire navigation with `useBoardNav()` (`nav.go(id)`, `nav.has(id)`, `nav.live`).
4. Use `PhoneFrame` (390 x 844). Memory screens use `MemPage`.
5. Verify at `/studio/s/<id>`, then type-check, build, commit.

## Traps

- **HeroUI `Button` (so `Press`) forces any inner svg to 16px with side margins.** Wrap icons in `.sm-glyph` and use the existing resets, or sizes and centring go wrong.
- **HeroUI `Switch` needs `Switch.Content` around `Switch.Control`/`Switch.Thumb`**, or it cannot be tapped.
- **The phone is scaled** in full-screen view. Divide measurements by `rect.width / offsetWidth`.
- **Scroll reveals** on the landing page start at opacity 0. Scroll, wait about 2 seconds, then screenshot.
- **Browser pane:** set a viewport with `resize_window` to test, and reset it to `desktop` when done. A blank page right after editing `vite.config.ts` is the dev server restarting.
- Blue outlines flashing on tappable things are the "Show interactions" feature, not a bug.
- Editing files: line endings are CRLF in places. Patch with a small Python script that normalises them, or use the Edit tool.
- `inspiration/` holds the visual references. `public/_mock/` is for viewing PDFs and must never be committed.

## Sample world (keep it consistent across screens)

Today is Saturday Dec 12, 2026. Alex is the user (`/avatars/alex.jpg`). Raj is the landlord: lease ends Feb 28 2027, tell him by Dec 29. Maya's birthday is Sunday. Dinner with Jordan tonight at Kin Khao. Mom lands Dec 20, United 1182, 4:10 pm. Con Edison $86.40 due Monday. Hulu cancelled Thursday. 142 things done since March, 31 this week; 57 pack runs; 286 talks since March 14; 464 things from 6 apps; 62 packs. Bottom bar: Home, Memory, Slick (centre), Packs, Vibe.

## Git

Repo `saman-des/slick-mem`, branch `main`, live at https://slick-mem.vercel.app. End commit messages with the Co-Authored-By line the session provides.
