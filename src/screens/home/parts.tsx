import type { CSSProperties, ComponentProps, ReactNode } from "react";

import { useState } from "react";

import { Avatar, Button, Chip } from "@heroui/react";
import { Check } from "lucide-react";

import { TAG_LABEL, type TagKind, draft } from "./data.ts";
import { Glass, type GlassName } from "./icons.tsx";

/**
 * Small pieces shared by the three Home explorations. Each one is a HeroUI
 * component that also exists in HeroUI Native (Button, Avatar, Chip), restyled
 * in home.css.
 */

/** Any pressable thing. HeroUI Button with its default look switched off. */
export function Press(props: ComponentProps<typeof Button>) {
  // data-act marks buttons that do something, for "Show interactions" in the full-screen view.
  return <Button data-act={props.onPress && !props.isDisabled ? "" : undefined} variant="ghost" {...props} />;
}

interface DiscProps {
  tone: [string, string];
  initials: string;
  size?: number;
  /** Portrait photo. */
  photo?: string;
  /** Glass icon for a company or place, shown instead of initials. */
  icon?: GlassName;
  name?: string;
}

/** A round avatar: a photo for a person, a glass icon on colour for a company. */
export function Disc({ tone, initials, size = 44, photo, icon, name }: DiscProps) {
  return (
    <Avatar
      className={photo ? "sm-disc sm-disc--photo" : "sm-disc"}
      style={{ width: size, height: size, "--a": tone[0], "--b": tone[1] } as CSSProperties}
    >
      {photo ? <Avatar.Image alt={name ?? ""} src={photo} /> : null}
      <Avatar.Fallback style={{ fontSize: Math.round(size * 0.38) }}>
        {icon ? <Glass name={icon} size={Math.round(size * 0.6)} tone="mono" /> : initials}
      </Avatar.Fallback>
    </Avatar>
  );
}

export function Tag({ kind }: { kind: TagKind }) {
  return <Chip className={`sm-tag sm-tag--${kind}`}>{TAG_LABEL[kind]}</Chip>;
}

export type Space = "personal" | "work";

export function SpaceSwitch({ value, onChange }: { value: Space; onChange: (v: Space) => void }) {
  return (
    <div aria-label="Space" className="sm-switch" data-value={value} role="group">
      <span aria-hidden="true" className="sm-switch__thumb" />
      {(["personal", "work"] as const).map((space) => (
        <Press
          key={space}
          aria-pressed={value === space}
          className="sm-switch__opt"
          onPress={() => onChange(space)}
        >
          {space === "personal" ? "Personal" : "Work"}
        </Press>
      ))}
    </div>
  );
}

/** Placeholder tabs. The app's real navigation has not been decided. */
export const TABS = [
  { id: "home", label: "Home", icon: "home", badge: 0 },
  { id: "people", label: "People", icon: "people", badge: 0 },
  { id: "approvals", label: "Approvals", icon: "approvals", badge: draft.count },
  { id: "memory", label: "Memory", icon: "memory", badge: 0 },
] as const satisfies readonly { id: string; label: string; icon: GlassName; badge: number }[];

export type TabId = (typeof TABS)[number]["id"];

export function TabButton({
  tab,
  active,
  onPress,
}: {
  tab: (typeof TABS)[number];
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Press
      aria-current={active ? "page" : undefined}
      aria-label={tab.badge ? `${tab.label}, ${tab.badge} waiting` : tab.label}
      className="sm-tab"
      onPress={onPress}
    >
      <Glass name={tab.icon} size={30} tone={active ? "brand" : "dim"} />
      <span className="sm-tab__label">{tab.label}</span>
      {tab.badge && !active ? <b className="sm-badge">{tab.badge}</b> : null}
    </Press>
  );
}

/** Approve-a-draft interaction: approve, see it confirmed, undo. */
export function useDraft() {
  const [sent, setSent] = useState(false);
  return { sent, approve: () => setSent(true), undo: () => setSent(false) };
}

export function SentRow({ onUndo }: { onUndo: () => void }) {
  return (
    <div className="sm-sent" role="status">
      <span className="flex items-center gap-2">
        <Check className="size-4" strokeWidth={3} />
        Sent to {draft.to}
      </span>
      <Press className="sm-link" onPress={onUndo}>
        Undo
      </Press>
    </div>
  );
}

export function SectionHead({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-3 flex min-h-8 items-center justify-between px-1">
      <h2 className="sm-h2">{title}</h2>
      {action}
    </div>
  );
}
