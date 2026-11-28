import type { ReactNode } from "react";

import { ChevronLeft } from "lucide-react";
import { siApple } from "simple-icons";

import { Press } from "../home/parts.tsx";

/**
 * Placeholder brand mark: a small world with one ring and one moon, on a lit
 * blue tile. It echoes the planet in the artwork. SlickMemory has no final
 * logo or name yet; swap this when it does.
 */
export function LogoMark({ size = 84 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="onb-mark" style={{ width: size, height: size, borderRadius: size * 0.3 }}>
      <svg fill="none" height={size * 0.74} viewBox="0 0 24 24" width={size * 0.74}>
        <defs>
          <radialGradient cx="0.36" cy="0.3" id="onb-mark-globe" r="0.85">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#e2eeff" />
            <stop offset="1" stopColor="#a7c8ff" />
          </radialGradient>
        </defs>
        <g transform="rotate(-24 12 12)">
          <path d="M2.4 12a9.6 3.6 0 0 1 19.2 0" opacity="0.5" stroke="#fff" strokeLinecap="round" strokeWidth="1.4" />
        </g>
        <circle cx="12" cy="12" fill="url(#onb-mark-globe)" r="5.3" />
        <g transform="rotate(-24 12 12)">
          <path d="M2.4 12a9.6 3.6 0 0 0 19.2 0" stroke="#fff" strokeLinecap="round" strokeWidth="1.6" />
          <circle cx="18.6" cy="14.6" fill="#fff" r="1.75" />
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
