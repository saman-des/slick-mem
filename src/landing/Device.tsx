import type { ReactNode } from "react";

/**
 * The phone used on the landing page. It wraps one of the real app screens
 * (which already draw their own 390 x 844 display) in a nicer body: a metal
 * band, a black bezel, side buttons and a soft reflection across the glass.
 *
 * The screen inside is the live design, not a picture, so the mockups update
 * whenever a screen changes. It is switched off for touch and keyboard here:
 * on the landing page it is only there to be looked at.
 *
 * Size comes from the CSS variable --s on the element (see .lp-phone--* in
 * landing.css), so each placement can shrink on small windows.
 */
export function Device({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`lp-phone ${className}`}>
      <div className="lp-phone__body">
        <span className="lp-phone__btn lp-phone__btn--action" />
        <span className="lp-phone__btn lp-phone__btn--up" />
        <span className="lp-phone__btn lp-phone__btn--down" />
        <span className="lp-phone__btn lp-phone__btn--power" />
        <div inert className="lp-phone__screen">
          {children}
        </div>
        <span className="lp-phone__glare" />
      </div>
    </div>
  );
}
