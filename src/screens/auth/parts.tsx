import type { ReactNode } from "react";

import { useId } from "react";

import { ChevronLeft } from "lucide-react";
import { siApple } from "simple-icons";

import { Press } from "../home/parts.tsx";

/**
 * The brand mark: Slick, the assistant. One glossy blue sphere with two
 * calm eyes. Nothing else, so it stays clear at every size.
 * The same drawing is the favicon (public/favicon.svg): keep the two in step.
 */
export function LogoMark({ size = 84 }: { size?: number }) {
  const id = useId();

  return (
    <span aria-hidden="true" className="onb-mark" style={{ width: size, height: size }}>
      <svg fill="none" height={size} viewBox="0 0 100 100" width={size}>
        <defs>
          <radialGradient cx="0.36" cy="0.28" id={`${id}body`} r="0.8">
            <stop stopColor="#cfe1ff" />
            <stop offset="0.24" stopColor="#74a6ff" />
            <stop offset="0.58" stopColor="#2c68ff" />
            <stop offset="1" stopColor="#1233c4" />
          </radialGradient>
          <radialGradient cx="0.5" cy="0.4" id={`${id}rim`} r="0.6">
            <stop offset="0.7" stopColor="#040f5a" stopOpacity="0" />
            <stop offset="1" stopColor="#040f5a" stopOpacity="0.28" />
          </radialGradient>
          <linearGradient id={`${id}shine`} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" fill={`url(#${id}body)`} r="48" />
        <circle cx="50" cy="50" fill={`url(#${id}rim)`} r="48" />
        <ellipse cx="40" cy="24" fill={`url(#${id}shine)`} rx="24" ry="13" transform="rotate(-18 40 24)" />
        <g className="onb-mark__face">
          <rect className="onb-mark__eye" fill="#fff" height="24" rx="5.5" width="11" x="33.5" y="38" />
          <rect className="onb-mark__eye onb-mark__eye--wink" fill="#fff" height="24" rx="5.5" width="11" x="55.5" y="38" />
        </g>
      </svg>
    </span>
  );
}

export function Wordmark({ size = 30 }: { size?: number }) {
  return (
    <span className="onb-word" style={{ fontSize: size }}>
      SlickMemory
    </span>
  );
}

export function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <Press isIconOnly aria-label="Back" className="sm-icon" onPress={onPress}>
      <ChevronLeft className="size-5" strokeWidth={2.25} />
    </Press>
  );
}

/** Apple's mark, for the Sign in with Apple button. */
export function AppleLogo({ size = 20 }: { size?: number }) {
  return (
    <svg aria-hidden="true" fill="currentColor" height={size} viewBox="0 0 24 24" width={size}>
      <path d={siApple.path} />
    </svg>
  );
}

/** Google's "G", in its own colours as Google's sign-in rules ask. */
export function GoogleLogo({ size = 20 }: { size?: number }) {
  return (
    <svg aria-hidden="true" height={size} viewBox="0 0 48 48" width={size}>
      <path
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        fill="#EA4335"
      />
      <path
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
        fill="#4285F4"
      />
      <path
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
        fill="#FBBC05"
      />
      <path
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        fill="#34A853"
      />
    </svg>
  );
}

export function Divider({ children }: { children: ReactNode }) {
  return (
    <div className="onb-or" role="separator">
      <span>{children}</span>
    </div>
  );
}
