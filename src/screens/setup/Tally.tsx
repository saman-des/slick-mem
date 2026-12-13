import { Check } from "lucide-react";

import "./setup.css";

/**
 * What a memory is made of, counted up while it is built or brought back.
 * "Building your memory" (first time) and "Bringing your memory" (logging in
 * on a new phone) show the same memory, so they share this one list.
 * Each kind fills in turn: a spinner while it is being read, a tick when done.
 */
export const MEMORY = [
  { name: "People", total: 214, from: 0, to: 40 },
  { name: "Plans", total: 126, from: 40, to: 65 },
  { name: "Documents", total: 86, from: 65, to: 88 },
  { name: "Places", total: 38, from: 88, to: 100 },
];

/** `progress` runs 0 to 100. */
export function MemoryTally({ progress }: { progress: number }) {
  return (
    <div className="set-tally">
      <div aria-label="Progress" aria-valuemax={100} aria-valuemin={0} aria-valuenow={progress} className="set-bar" role="progressbar">
        <span style={{ width: `${progress}%` }} />
      </div>

      <ul className="set-sources">
        {MEMORY.map((m) => {
          const state = progress >= m.to ? "done" : progress >= m.from ? "now" : "wait";
          const count = state === "done" ? m.total : Math.round((m.total * (progress - m.from)) / (m.to - m.from));
          return (
            <li key={m.name} data-state={state}>
              <i aria-hidden="true">{state === "done" ? <Check className="size-3" strokeWidth={3.4} /> : null}</i>
              <b>{m.name}</b>
              <span className="tabular">{state === "wait" ? "Up next" : count.toLocaleString("en-US")}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
