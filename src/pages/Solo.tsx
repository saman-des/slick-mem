import { Link, useParams } from "react-router";

import { PhoneFrame } from "../components/PhoneFrame.tsx";
import { sections } from "../data/board.tsx";

/** One screen on its own at true size, for a direct link: /studio/s/<screen id>. */
export function Solo() {
  const { id } = useParams();
  const screen = sections.flatMap((s) => s.screens).find((s) => s.id === id);

  if (!screen) {
    return (
      <div className="p-10">
        <p className="text-sm">No screen called “{id}”.</p>
        <Link className="mt-3 inline-block text-sm font-medium text-accent hover:underline" to="/studio">
          Back to the board
        </Link>
      </div>
    );
  }

  return (
    <main className="flex min-h-dvh items-start justify-center bg-black p-3">
      {screen.element ?? <PhoneFrame />}
    </main>
  );
}
