import type { ReactNode } from "react";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { BackButton } from "../auth/parts.tsx";
import { Dock } from "../home/Dock.tsx";
import { Glass } from "../home/icons.tsx";
import { Press } from "../home/parts.tsx";
import { AppLogo } from "../setup/logos.tsx";
import { OWE_LABEL, type Origin, type Owe, type Person } from "./data.ts";

/** Small pieces shared by the Memory screens. */

/**
 * A person's photo inside a ring. The ring is how recently you talked: full
 * for yesterday, nearly empty after weeks. `tone` recolours it when the person
 * needs something from you.
 */
export function Face({
  person,
  size = 44,
  ring = true,
  tone = "blue",
}: {
  person: Person;
  size?: number;
  ring?: boolean;
  tone?: "blue" | "amber";
}) {
  const box = size + 10;
  const r = box / 2 - 1.5;
  const around = 2 * Math.PI * r;

  return (
    <span className="m-face" data-tone={tone} style={{ width: box, height: box }}>
      {ring ? (
        <svg aria-hidden="true" fill="none" height={box} viewBox={`0 0 ${box} ${box}`} width={box}>
          <circle className="m-face__track" cx={box / 2} cy={box / 2} r={r} strokeWidth="2" />
          <circle
            className="m-face__arc"
            cx={box / 2}
            cy={box / 2}
            r={r}
            strokeDasharray={`${around * person.close} ${around}`}
            strokeLinecap="round"
            strokeWidth="2"
            transform={`rotate(-90 ${box / 2} ${box / 2})`}
          />
        </svg>
      ) : null}
      <img alt="" draggable={false} src={person.photo} style={{ width: size, height: size }} />
    </span>
  );
}

export function OweTag({ kind }: { kind: Owe }) {
  return (
    <span className="m-owe" data-kind={kind}>
      {OWE_LABEL[kind]}
    </span>
  );
}

/** Quoted words, with the [[bracketed]] part highlighted: the exact words a fact was read from. */
export function Marked({ text }: { text: string }) {
  return <>{text.split(/\[\[(.+?)\]\]/).map((part, i) => (i % 2 ? <mark key={part}>{part}</mark> : part))}</>;
}

/** The round mark of where something came from: the app's real logo, or an icon. */
export function Mark({ origin, size = 32 }: { origin: Origin; size?: number }) {
  const inner = Math.round(size * 0.56);
  return (
    <span className="b-chip" style={{ width: size, height: size }}>
      {origin.logo ? <AppLogo name={origin.logo} size={inner} /> : <Glass name={origin.icon ?? "doc"} size={inner} />}
    </span>
  );
}

/** A titled part of a Memory screen. The title and the gap above it are what set one part off from the next. */
export function Sec({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="m-sec">
      <header>
        <h2>{title}</h2>
        {note ? <span>{note}</span> : null}
      </header>
      {children}
    </section>
  );
}

/** Filter pills. One is always chosen. */
export function Pick<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div aria-label={label} className="m-pick" role="group">
      {options.map((o) => (
        <Press key={o.id} aria-pressed={value === o.id} className="m-pick__opt" onPress={() => onChange(o.id)}>
          {o.label}
          {o.count != null ? <i className="tabular">{o.count}</i> : null}
        </Press>
      ))}
    </div>
  );
}

/** A screen one step inside Memory: back button, then the page, with the bottom bar. */
export function MemPage({
  back,
  onBack,
  right,
  children,
  backdrop,
}: {
  back: string;
  /** Runs just before going back, for a screen that hands something to the one before it. */
  onBack?: () => void;
  /** Something small on the right of the back button's row. */
  right?: ReactNode;
  children: ReactNode;
  backdrop?: ReactNode;
}) {
  const nav = useBoardNav();
  return (
    <PhoneFrame
      backdrop={
        backdrop ?? (
          <>
            <div className="d-sky" />
            <div className="sm-grain" />
          </>
        )
      }
      className="sm home-a brief mem"
      floating={<Dock active="memory" />}
    >
      <div className="flex flex-col px-5 pb-40 pt-1">
        <header className="m-head">
          <BackButton
            onPress={() => {
              onBack?.();
              nav.go(back);
            }}
          />
          {right}
        </header>
        {children}
      </div>
    </PhoneFrame>
  );
}
