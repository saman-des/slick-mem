# SlickMemory — UI designs

Clickable screen designs for the SlickMemory mobile app, built in code instead
of Figma. This is a design deliverable and handoff spec, not the shipping app.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5173.

- `/` is the landing page (the marketing website). This is the address to share.
- `/studio` is the board: every section and screen on one dark canvas, like a Figma board.
- `/studio/s/<screen id>` shows one screen on its own at true size.
- `/studio/baseline` shows HeroUI's default look, before any customisation.

The board is not password-protected. It is only kept off the landing page: nothing
there links to it, so people need to know the `/studio` address to find it.

The app is dark-only; there is no light mode.

## Using the board

| To do this | Do this |
|---|---|
| Pan | Drag anywhere, or scroll |
| Zoom | Ctrl/Cmd + scroll, pinch, or the + and − buttons |
| See everything | "Fit all", or Shift+1 |
| Jump to a section or screen | Click it in the left panel, or click a section's name on the board |
| Select a screen | Click it. Arrows touching it light up |
| Full screen | The "Full screen" button, F, or double-click a screen. Arrow keys step through screens; Esc leaves |

## How it is set up

| Path | What it is |
|---|---|
| `PRODUCT.md` | What the product is and who it is for. |
| `docs/native-rulebook.md` | Which components are allowed, so developers can rebuild every screen in React Native. |
| `docs/mockup-outline.txt` | Text of the original mockups. Background reading only, not a screen list. |
| `src/data/board.ts` | The board's sections, screens, and arrows. Placeholders until the screen list is decided. |
| `src/board/` | The board itself: pan and zoom, layout, arrows, full-screen view. |
| `src/components/PhoneFrame.tsx` | The 390 x 844 phone every screen is designed inside. |
| `src/components/TabBar.tsx` | Bottom tab bar. The tabs themselves are not decided yet. |
| `src/index.css` | Theme. Still HeroUI defaults; the visual direction goes here. |

## Stack

React 19, Vite, Tailwind CSS v4, HeroUI v3, Lucide icons.
