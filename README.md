# SlickMem — app designs

Clickable screen designs for the SlickMem mobile app, built in code instead of
Figma. This is the design deliverable and the handover to development. It is
not the shipping app.

The screens here are web code (React + HeroUI v3). The real app is built in
React Native with **HeroUI Native**. Every screen uses only components that
exist in HeroUI Native, so each one has a direct match.

## For the developer: read this first

1. **Open the design system** at `/studio/system`. It has the colours, type,
   spacing, shapes, icons and every component, each with the HeroUI Native
   component to build it from. Start from HeroUI Native and restyle it. Only
   the pieces listed under "Built by hand" need custom work.
2. **Build only what is marked Ready for dev.** On the board, finished screens
   carry a green "Ready for dev" badge, and the side panel can list only those.
   Anything without the badge may still change.
3. **Click through the flows.** Open a screen full screen (`/studio/s/<id>`) and
   its buttons move to the next screen. Turn on "Show interactions" to see
   everything that can be tapped.
4. **Read exact values from the code.** Each screen's layout is in
   `src/screens/<section>/`, and its styles are in the `.css` file beside it.
5. **Everything shown is sample content.** Alex, Raj, the bills and all the
   numbers are made up. Real content comes from the backend.

Also worth knowing:

- The app is **dark only**. There is no light mode.
- Screens are drawn at **390 × 844** (iPhone 15). Widths stretch; lists scroll.
- The section "Home · earlier directions" is old work and is not to be built.
- Accessibility rules are at the end of the design system page.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5173.

| Address | What it is |
|---|---|
| `/` | The landing page (the marketing website). This is the address to share publicly. |
| `/studio` | The board: every section and screen on one dark canvas, like a Figma board. |
| `/studio/s/<screen id>` | One screen on its own at true size, clickable. |
| `/studio/system` | The design system. |

The board is not password-protected. It is only kept off the landing page:
nothing there links to it, so people need to know the `/studio` address.

On a phone, `/studio` shows a simple list of screens instead of the board.

## Using the board

| To do this | Do this |
|---|---|
| Pan | Drag anywhere, or scroll |
| Zoom | Ctrl/Cmd + scroll, pinch, or the + and − buttons |
| See everything | "Fit all", or Shift+1 |
| Jump to a section or screen | Click it in the left panel, or click a section's name on the board |
| Select a screen | Click it. Arrows touching it light up |
| Full screen | The "Full screen" button, F, or double-click a screen. Arrow keys step through screens; Esc leaves |
| See only finished screens | Click "Ready for dev" at the top of the left panel |

## For the designer: marking and hiding screens

These two only work on your own computer (`npm run dev`). On the hosted site
the marks are shown but cannot be changed.

| To do this | Do this |
|---|---|
| Mark one screen Ready for dev | Select it and press "Mark ready for dev" in the bottom bar, or hover it in the left panel and click the `</>` button |
| Mark a whole section | Hover the section in the left panel and click its `</>` button |
| Take a mark off | Click the same button again |
| Hide a screen or section | Hover it in the left panel and click the eye |

Each change is saved into the project straight away (`src/data/ready.json` and
`src/data/hidden.json`). It reaches the hosted site the next time the project
is pushed.

## How it is set up

| Path | What it is |
|---|---|
| `PRODUCT.md` | What the product is and who it is for. |
| `docs/native-rulebook.md` | Which HeroUI components are allowed, with their HeroUI Native names. |
| `docs/heroui-native-llms.txt` | HeroUI Native's own index of its documentation. |
| `docs/mockup-outline.txt` | Text of the original mockups. Background reading only. |
| `src/data/board.tsx` | The board's sections, screens and arrows. A screen's `id` is its address. |
| `src/data/ready.json` | The screens marked Ready for dev. |
| `src/data/hidden.json` | The screens hidden from the hosted site. |
| `src/screens/auth/` | Getting in: splash, welcome, sign up, log in, code, username. |
| `src/screens/setup/` | First-time setup, and the real app logos (`logos.tsx`). |
| `src/screens/home/` | Home, the bottom bar (`Dock.tsx`), the icons (`icons.tsx`) and the shared look (`home.css`). |
| `src/screens/memory/` | The Memory tab and everything inside it. |
| `src/pages/System.tsx` | The design system page. |
| `src/board/` | The board itself: pan and zoom, layout, arrows, full-screen view. |
| `src/components/PhoneFrame.tsx` | The 390 × 844 phone every screen is drawn inside. Preview only, not part of the app. |
| `src/landing/` | The marketing website. |

Where the look lives: the shared tokens (text colours, radii, glass, buttons)
are at the top of `src/screens/home/home.css`. Each section adds its own pieces
in the `.css` file in its folder.

## Stack

React 19, Vite, Tailwind CSS v4, HeroUI v3, Manrope, Nucleo glass icons, Lucide.
