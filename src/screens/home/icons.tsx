import type { CSSProperties, FC, SVGProps } from "react";

import { useId } from "react";

import {
  IconBan,
  IconBell,
  IconBolt,
  IconCalendar,
  IconCarFront,
  IconCircleCheck,
  IconClipboardCheck,
  IconConnect,
  IconDeleteX,
  IconEarth,
  IconEnvelope,
  IconEye,
  IconEyeClosed,
  IconFaceGrin,
  IconFile,
  IconFlag,
  IconFlame,
  IconHeart,
  IconHouse,
  IconKnifeSpoon,
  IconLink,
  IconLocation,
  IconLock,
  IconMagnifier,
  IconMoneyBill,
  IconMsgs,
  IconPen,
  IconPhone,
  IconSalad,
  IconSparkle,
  IconSquareGrid,
  IconSuitcase,
  IconTeam,
  IconThinkingHead,
  IconUser,
  IconUsers,
  IconWalletContent,
} from "nucleo-glass";

/**
 * The app's icons.
 *
 * Most come from Nucleo's free glass set (`nucleo-glass`). Each icon is two
 * layers: a solid back shape and a frosted front pane. Their colours are CSS
 * variables, so the same icon is re-lit per surface through a "tone" below.
 * Icons the set does not have (microphone, add person) are drawn here in the
 * same two-layer language, using the same variables.
 */

export type Tone = "brand" | "tint" | "mono" | "ink" | "dim";

const vars = (back1: string, back2: string, front1: string, front2: string, light = "#ffffff") =>
  ({
    "--nc-gradient-1-color-1": back1,
    "--nc-gradient-1-color-2": back2,
    "--nc-gradient-2-color-1": front1,
    "--nc-gradient-2-color-2": front2,
    "--nc-light": light,
  }) as CSSProperties;

const TONES: Record<Tone, CSSProperties> = {
  /** On dark surfaces: blue back, bright frosted front. */
  brand: vars("#a6caff", "#2c68ff", "#ffffffe0", "#dce8ff94"),
  /** The open tab: brand blue in the back layer, a bright front with a hint of blue. */
  tint: vars("#8fb8ff", "#2c68ff", "#d4e3fff2", "#9dbfffb8"),
  /** On blue surfaces (orb, primary button): white on white. */
  mono: vars("#ffffffb0", "#ffffff6b", "#fffffff5", "#ffffffb8"),
  /** On white surfaces: navy. */
  ink: vars("#2c68ff", "#0f2f9e", "#0b1b4dd1", "#0b1b4d8f"),
  /** Inactive: quiet, but still above 3:1 against the bar. */
  dim: vars("#ffffff73", "#ffffff4d", "#ffffffb8", "#ffffff80", "#ffffffa6"),
};

type NucleoIcon = FC<SVGProps<SVGSVGElement> & { size?: number | string; uniqueId?: string }>;

const NUCLEO = {
  home: IconHouse,
  people: IconUsers,
  team: IconTeam,
  approvals: IconClipboardCheck,
  memory: IconThinkingHead,
  assistant: IconSparkle,
  search: IconMagnifier,
  bell: IconBell,
  plan: IconCalendar,
  money: IconWalletContent,
  mail: IconEnvelope,
  eye: IconEye,
  eyeOff: IconEyeClosed,
  packs: IconSquareGrid,
  goals: IconFlag,
  vibe: IconFaceGrin,
  phone: IconPhone,
  lock: IconLock,
  remove: IconDeleteX,
  doc: IconFile,
  place: IconLocation,
  pen: IconPen,
  link: IconLink,
  done: IconCircleCheck,
  ban: IconBan,
  bolt: IconBolt,
  car: IconCarFront,
  earth: IconEarth,
  flame: IconFlame,
  heart: IconHeart,
  dinner: IconKnifeSpoon,
  bill: IconMoneyBill,
  food: IconSalad,
  trip: IconSuitcase,
  connect: IconConnect,
  chat: IconMsgs,
} satisfies Record<string, NucleoIcon>;

export type GlassName = keyof typeof NUCLEO | "mic" | "add" | "key";

/** Every icon the app uses, for the design system page. */
export const GLASS_NAMES = [...Object.keys(NUCLEO), "mic", "add", "key"] as GlassName[];

interface GlassProps {
  name: GlassName;
  size?: number;
  tone?: Tone;
}

export function Glass({ name, size = 24, tone = "brand" }: GlassProps) {
  const id = useId();
  const style = TONES[tone];

  let icon;
  if (name === "mic") {
    icon = <MicGlass id={id} size={size} style={style} />;
  } else if (name === "key") {
    icon = <KeyGlass id={id} size={size} style={style} />;
  } else if (name === "add") {
    icon = (
      <>
        <IconUser size={size} style={style} uniqueId={id} />
        <PlusBadge size={size} tone={tone} />
      </>
    );
  } else {
    const Icon: NucleoIcon = NUCLEO[name];
    icon = <Icon size={size} style={style} uniqueId={id} />;
  }

  return (
    <span aria-hidden="true" className="sm-glyph" style={{ width: size, height: size }}>
      {icon}
    </span>
  );
}

/** Microphone, drawn to match: a blue cradle and stem behind a frosted capsule. */
function MicGlass({ id, size, style }: { id: string; size: number; style: CSSProperties }) {
  const back = `${id}mic-back`;
  const front = `${id}mic-front`;
  const edge = `${id}mic-edge`;

  return (
    <svg fill="none" height={size} style={style} viewBox="0 0 24 24" width={size}>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id={back} x1="12" x2="12" y1="9" y2="23">
          <stop stopColor="var(--nc-gradient-1-color-1, #575757)" />
          <stop offset="1" stopColor="var(--nc-gradient-1-color-2, #151515)" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id={front} x1="12" x2="12" y1="1" y2="16">
          <stop stopColor="var(--nc-gradient-2-color-1, #e3e3e599)" />
          <stop offset="1" stopColor="var(--nc-gradient-2-color-2, #bbbbc099)" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id={edge} x1="12" x2="12" y1="1" y2="10">
          <stop stopColor="var(--nc-light, #fff)" />
          <stop offset="1" stopColor="var(--nc-light, #fff)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M4.75 10.75a7.25 7.25 0 0 0 14.5 0" stroke={`url(#${back})`} strokeLinecap="round" strokeWidth="2.5" />
      <path d="M12 18v4M8.5 22h7" stroke={`url(#${back})`} strokeLinecap="round" strokeWidth="2.5" />
      <rect fill={`url(#${front})`} height="14.5" rx="4.5" width="9" x="7.5" y="1" />
      <rect height="13.75" rx="4.125" stroke={`url(#${edge})`} strokeWidth="0.75" width="8.25" x="7.875" y="1.375" />
    </svg>
  );
}

/**
 * Key, drawn level and centred so it sits squarely beside a line of text:
 * a blue shaft and teeth behind a frosted ring.
 */
function KeyGlass({ id, size, style }: { id: string; size: number; style: CSSProperties }) {
  const back = `${id}key-back`;
  const front = `${id}key-front`;
  const edge = `${id}key-edge`;

  return (
    <svg fill="none" height={size} style={style} viewBox="0 0 24 24" width={size}>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id={back} x1="16" x2="16" y1="10" y2="17">
          <stop stopColor="var(--nc-gradient-1-color-1, #575757)" />
          <stop offset="1" stopColor="var(--nc-gradient-1-color-2, #151515)" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id={front} x1="8" x2="8" y1="6" y2="18">
          <stop stopColor="var(--nc-gradient-2-color-1, #e3e3e599)" />
          <stop offset="1" stopColor="var(--nc-gradient-2-color-2, #bbbbc099)" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id={edge} x1="8" x2="8" y1="6" y2="13">
          <stop stopColor="var(--nc-light, #fff)" />
          <stop offset="1" stopColor="var(--nc-light, #fff)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M11 10.6h10.4a1.4 1.4 0 0 1 0 2.8H21v2.2a1.1 1.1 0 0 1-2.2 0v-2.2h-1.3v3.2a1.1 1.1 0 0 1-2.2 0v-3.2H11z"
        fill={`url(#${back})`}
      />
      <path
        clipRule="evenodd"
        d="M8 6a6 6 0 1 1 0 12A6 6 0 0 1 8 6zm0 3.9a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2z"
        fill={`url(#${front})`}
        fillRule="evenodd"
      />
      <circle cx="8" cy="12" r="5.625" stroke={`url(#${edge})`} strokeWidth="0.75" />
    </svg>
  );
}

/** The plus that turns a person into "add person". Sits on the icon's lower right. */
function PlusBadge({ size, tone }: { size: number; tone: Tone }) {
  const d = Math.round(size * 0.5);
  const disc = tone === "ink" ? "#0b1b4d" : "#ffffff";
  const plus = tone === "ink" ? "#ffffff" : "#1c50ee";

  return (
    <svg
      fill="none"
      height={d}
      style={{ position: "absolute", right: -Math.round(size * 0.14), bottom: -Math.round(size * 0.1) }}
      viewBox="0 0 12 12"
      width={d}
    >
      <circle cx="6" cy="6" fill={disc} r="5.25" stroke="rgb(6 10 28 / 0.55)" strokeWidth="1" />
      <path d="M6 3.4v5.2M3.4 6h5.2" stroke={plus} strokeLinecap="round" strokeWidth="1.6" />
    </svg>
  );
}
