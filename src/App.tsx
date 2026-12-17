import { Suspense, lazy, useEffect, useState } from "react";

import { Navigate, Route, Routes } from "react-router";

import { About } from "./landing/About.tsx";
import { Join } from "./landing/Join.tsx";
import { Landing } from "./landing/Landing.tsx";
import { Legal } from "./landing/Legal.tsx";
import { LEGAL_DOCS } from "./landing/legalText.ts";

/**
 * Addresses.
 *
 *   /                  the landing page: the public face, safe to send to anyone
 *   /privacy, /terms   the website's legal pages
 *   /waitlist          join the waitlist
 *   /studio            the design board with every app screen
 *   /studio/s/<id>     one screen on its own, at true size
 *   /studio/system     the design system: colours, type, components, for the developer
 *
 * The board is not protected: anyone who knows the /studio address can open
 * it. It is simply not linked from the landing page. It also loads separately,
 * so visitors to the landing page never download it.
 *
 * On a phone, /studio shows a simple list of screens instead of the board,
 * because drawing every screen at once is too much for a phone's browser.
 */
const STUDIO = "/studio";

const Board = lazy(() => import("./board/Board.tsx").then((m) => ({ default: m.Board })));
const System = lazy(() => import("./pages/System.tsx").then((m) => ({ default: m.System })));
const Solo = lazy(() => import("./pages/Solo.tsx").then((m) => ({ default: m.Solo })));
const StudioList = lazy(() => import("./pages/StudioList.tsx").then((m) => ({ default: m.StudioList })));

/** Phones, and tablets held upright. */
const SMALL = "(max-width: 760px), (pointer: coarse) and (max-width: 1024px)";

function useSmallScreen() {
  const [small, setSmall] = useState(() => window.matchMedia(SMALL).matches);

  useEffect(() => {
    const media = window.matchMedia(SMALL);
    const update = () => setSmall(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return small;
}

/** The full board on a computer, the list of screens on a phone. */
function Studio() {
  return useSmallScreen() ? <StudioList /> : <Board />;
}

export function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Landing />} path="/" />
        <Route element={<Join />} path="/waitlist" />
        <Route element={<About />} path="/about" />
        {LEGAL_DOCS.map((doc) => (
          <Route key={doc.slug} element={<Legal key={doc.slug} doc={doc} />} path={`/${doc.slug}`} />
        ))}
        <Route element={<Studio />} path={STUDIO} />
        <Route element={<System />} path={`${STUDIO}/system`} />
        <Route element={<Solo />} path={`${STUDIO}/s/:id`} />
        {/* Anything else, including the old /landing address, goes to the landing page. */}
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </Suspense>
  );
}
