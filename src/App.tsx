import { Suspense, lazy } from "react";

import { Navigate, Route, Routes } from "react-router";

import { Landing } from "./landing/Landing.tsx";

/**
 * Addresses.
 *
 *   /                  the landing page: the public face, safe to send to anyone
 *   /studio            the design board with every app screen
 *   /studio/s/<id>     one screen on its own, at true size
 *   /studio/baseline   HeroUI's default look, for reference
 *
 * The board is not protected: anyone who knows the /studio address can open
 * it. It is simply not linked from the landing page. It also loads separately,
 * so visitors to the landing page never download it.
 */
const STUDIO = "/studio";

const Board = lazy(() => import("./board/Board.tsx").then((m) => ({ default: m.Board })));
const Baseline = lazy(() => import("./pages/Baseline.tsx").then((m) => ({ default: m.Baseline })));
const Solo = lazy(() => import("./pages/Solo.tsx").then((m) => ({ default: m.Solo })));

export function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Landing />} path="/" />
        <Route element={<Board />} path={STUDIO} />
        <Route element={<Baseline />} path={`${STUDIO}/baseline`} />
        <Route element={<Solo />} path={`${STUDIO}/s/:id`} />
        {/* Anything else, including the old /landing address, goes to the landing page. */}
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </Suspense>
  );
}
