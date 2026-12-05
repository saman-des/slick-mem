import "@fontsource-variable/manrope/index.css";

import { useBoardNav } from "../../board/nav.tsx";
import { PhoneFrame } from "../../components/PhoneFrame.tsx";
import { others, people } from "../home/data.ts";
import "../home/home.css";
import { Glass } from "../home/icons.tsx";
import { Disc, Press } from "../home/parts.tsx";
import { Planet, Silk } from "./art.tsx";
import "./auth.css";
import { LogoMark, Wordmark } from "./parts.tsx";

/**
 * The orbit: one tilted ellipse around the planet. Each person sits exactly on
 * it (x and y are points on that ellipse). The far side of the ring passes
 * behind the planet, the near side in front.
 *
 * What each person is waiting on is a small badge on their avatar, not a line
 * of text: the sentence below the picture does the explaining.
 */
const RING = { cx: 195, cy: 170, rx: 150, ry: 70, tilt: -14 };

// Sizes follow depth: the person on the near side of the ring is largest,
// the one on the far side smallest.
const ORBIT = [
  { person: people[0], size: 54, x: 50, y: 187, badge: "bell" },
  { person: people[1], size: 42, x: 305, y: 101, badge: "plan" },
  { person: others[0], size: 70, x: 249, y: 226, badge: "mail" },
] as const;

const ringTransform = `rotate(${RING.tilt} ${RING.cx} ${RING.cy})`;
const ringStart = `M${RING.cx - RING.rx} ${RING.cy}a${RING.rx} ${RING.ry} 0 0`;

/**
 * Welcome. Says what the app does in one picture and one sentence: the people
 * in your life circling one world.
 */
export function Welcome() {
  const nav = useBoardNav();

  return (
    <PhoneFrame
      backdrop={
        <>
          <Silk dim={0.8} />
          <div className="onb-vignette" />
          <div className="sm-grain" />
        </>
      }
      className="sm onb"
    >
      <div className="flex flex-1 flex-col">
        <header className="flex items-center gap-2.5 px-6 pt-1">
          <LogoMark size={34} />
          <Wordmark size={18} />
        </header>

        <div aria-hidden="true" className="onb-scene">
          <svg className="absolute inset-0" fill="none" height="330" viewBox="0 0 390 330" width="390">
            <path
              d={`${ringStart} 1 ${RING.rx * 2} 0`}
              stroke="rgb(255 255 255 / 0.3)"
              strokeWidth="1.25"
              transform={ringTransform}
            />
          </svg>
          <Planet size={236} style={{ left: 77, top: 52 }} />
          <svg className="absolute inset-0" fill="none" height="330" viewBox="0 0 390 330" width="390">
            <path
              d={`${ringStart} 0 ${RING.rx * 2} 0`}
              stroke="rgb(255 255 255 / 0.62)"
              strokeLinecap="round"
              strokeWidth="1.5"
              transform={ringTransform}
            />
          </svg>
          {ORBIT.map(({ person, size, x, y, badge }) => (
            <div key={person.id} className="onb-sat" style={{ left: x, top: y }}>
              <span className="onb-orbiter" style={{ width: size + 8, height: size + 8 }}>
                <Disc initials={person.initials} name={person.name} photo={person.photo} size={size} tone={person.tone} />
                <span className="onb-pip" style={{ width: Math.round(size * 0.42), height: Math.round(size * 0.42) }}>
                  <Glass name={badge} size={Math.round(size * 0.26)} />
                </span>
              </span>
            </div>
          ))}
        </div>

        <section className="onb-sheet">
          <h1 className="onb-title">
            Hi, I&apos;m Slick.
            <br />
            Your personal secretary.
          </h1>
          <p className="onb-lede">
            I remember your people and plans, get things ready for you, and never act without your OK.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Press className="sm-btn sm-btn--primary" onPress={() => nav.go("sign-up")}>
              Get started
            </Press>
            <Press className="sm-btn sm-btn--dark" onPress={() => nav.go("log-in")}>
              I already have an account
            </Press>
          </div>
          <p className="onb-legal">
            By continuing you agree to the <u>Terms</u> and <u>Privacy Policy</u>.
          </p>
        </section>
      </div>
    </PhoneFrame>
  );
}
