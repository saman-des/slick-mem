import { useBoardNav } from "../../board/nav.tsx";
import { Glass, type GlassName } from "./icons.tsx";
import { Press } from "./parts.tsx";

/**
 * The bottom bar, shared by every main screen.
 *
 * Four tabs, two each side of Slick: Home (what needs you), Memory (what Slick
 * knows), Packs (what Slick can do) and Vibe (how you are doing). Slick sits
 * in the middle because it is reachable from everywhere, not a place of its own.
 */
export const TABS: { id: string; label: string; icon: GlassName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "memory", label: "Memory", icon: "memory" },
  { id: "packs", label: "Packs", icon: "packs" },
  { id: "vibe", label: "Vibe", icon: "vibe" },
];

export function Dock({ active }: { active: string }) {
  const nav = useBoardNav();

  const tabButton = (t: (typeof TABS)[number]) => (
    <Press
      key={t.id}
      aria-current={active === t.id ? "page" : undefined}
      aria-label={t.label}
      className="n-tab"
      onPress={nav.has(t.id) ? () => nav.go(t.id) : undefined}
    >
      <Glass name={t.icon} size={26} tone={active === t.id ? "tint" : "dim"} />
      <span className="n-tab__label">{t.label}</span>
    </Press>
  );

  return (
    <div className="sm-dock">
      <nav aria-label="Main" className="n-bar">
        <div className="n-side">{TABS.slice(0, 2).map(tabButton)}</div>
        {/* Slick sits in a shallow well pressed into the bar. */}
        <span className="n-well">
          <Press isIconOnly aria-label="Ask or tell Slick" className="sm-orb n-orb">
            <Glass name="assistant" size={26} tone="mono" />
          </Press>
        </span>
        <div className="n-side">{TABS.slice(2).map(tabButton)}</div>
      </nav>
    </div>
  );
}
