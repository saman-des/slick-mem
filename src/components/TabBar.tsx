import type { LucideIcon } from "lucide-react";

export interface TabItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface TabBarProps {
  tabs: TabItem[];
  active: string;
  onChange?: (id: string) => void;
}

/**
 * Bottom tab bar. HeroUI Native has none: in the real app this comes from the
 * navigation library, so this is a web stand-in. Which tabs the app has is not
 * decided yet, so the tabs are passed in. Baseline styling only.
 */
export function TabBar({ tabs, active, onChange }: TabBarProps) {
  return (
    <nav
      aria-label="Main"
      className="shrink-0 border-t border-border bg-background"
      style={{ paddingBottom: "var(--safe-bottom)" }}
    >
      <ul className="flex">
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = id === active;
          return (
            <li key={id} className="flex-1">
              <button
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[52px] w-full flex-col items-center justify-center gap-0.5 outline-none transition-colors duration-150 focus-visible:bg-default ${
                  isActive ? "text-accent" : "text-muted"
                }`}
                type="button"
                onClick={() => onChange?.(id)}
              >
                <Icon className="size-6" strokeWidth={isActive ? 2.25 : 1.75} />
                <span className="text-[11px] font-medium leading-none">{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
