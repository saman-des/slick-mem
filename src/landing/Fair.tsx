import { type ReactNode, useRef, useState } from "react";

import { AnimatePresence, motion, useInView } from "motion/react";

import { Glass, type GlassName } from "../screens/home/icons.tsx";
import { EASE, Reveal, usePhase } from "./fx.tsx";

/**
 * Under the plans: two things that hold on either plan. You choose the AI model
 * Slick uses, and the price is set for where you live.
 *
 * THREE VERSIONS, TO CHOOSE FROM. Add ?fair=a, ?fair=b or ?fair=c to the
 * address to see each one; the small A B C picker does the same. Once one is
 * chosen, the other two and the picker are deleted.
 */

/** Sample models. They are named by what they are good for, not by brand. */
const MODELS: { id: string; name: string; note: string; icon: GlassName }[] = [
  { id: "quick", name: "Quick", note: "Lowest cost", icon: "bolt" },
  { id: "balanced", name: "Balanced", note: "Best all-round", icon: "assistant" },
  { id: "local", name: "Local", note: "Fits your country's rules", icon: "lock" },
];

/** Sample regions and prices. Nothing here is decided: replace before launch. */
const REGIONS: { id: string; name: string; price: string }[] = [
  { id: "us", name: "United States", price: "$10" },
  { id: "in", name: "India", price: "₹299" },
  { id: "eu", name: "Europe", price: "€9" },
  { id: "br", name: "Brazil", price: "R$29" },
];

/** Version A shows three regions, to match its three models. */
const NEAR = REGIONS.slice(0, 3);

type Version = "a" | "b" | "c";

function startVersion(): Version {
  const v = new URLSearchParams(window.location.search).get("fair");
  return v === "b" || v === "c" ? v : "a";
}

export function Fair() {
  const [version, setVersion] = useState<Version>(startVersion);
  const asked = new URLSearchParams(window.location.search).has("fair");

  const pick = (v: Version) => {
    setVersion(v);
    const url = new URL(window.location.href);
    url.searchParams.set("fair", v);
    window.history.replaceState(null, "", url);
  };

  return (
    <div className="lp-fair" data-version={version}>
      {version === "a" ? <Demos /> : version === "b" ? <Sentence /> : <Console />}

      {/* Only while choosing: on your own computer, or when the address asks for a version. */}
      {import.meta.env.DEV || asked ? (
        <div aria-label="Version of this section" className="lp-fairpick" role="group">
          <span>Version</span>
          {(["a", "b", "c"] as const).map((v) => (
            <button key={v} aria-pressed={version === v} type="button" onClick={() => pick(v)}>
              {v.toUpperCase()}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Steps through a list by itself while on screen, until the visitor picks one. */
function useCycle(length: number, every: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const [chosen, setChosen] = useState<number | null>(null);
  const durations = useRef(Array.from({ length }, () => every)).current;
  const auto = usePhase(durations, inView && chosen === null);
  return { ref, at: chosen ?? auto, choose: setChosen };
}

/* ---- Version A: two matching cards, each with a small live demo ---- */

function Demos() {
  const model = useCycle(MODELS.length, 2400);
  const region = useCycle(NEAR.length, 2400);
  const m = MODELS[model.at];
  const r = NEAR[region.at];

  return (
    <div className="lp-demos">
      <Reveal className="lp-flat lp-demo" delay={0.1}>
        <div ref={model.ref} className="lp-demo__stage">
          <div aria-label="AI model" className="lp-orbs" role="group">
            {MODELS.map((x, i) => (
              <button
                key={x.id}
                aria-label={x.name}
                aria-pressed={model.at === i}
                type="button"
                onClick={() => model.choose(i)}
              >
                <Glass name={x.icon} size={24} tone={model.at === i ? "mono" : "dim"} />
              </button>
            ))}
          </div>
          <Swap id={m.id}>
            <b>{m.name}</b>
            <span>{m.note}</span>
          </Swap>
        </div>
        <h3>Your choice of AI</h3>
        <p>Pick a model by preference, budget or local law.</p>
      </Reveal>

      <Reveal className="lp-flat lp-demo" delay={0.2}>
        <div ref={region.ref} className="lp-demo__stage">
          <div aria-label="Region" className="lp-orbs lp-orbs--text" role="group">
            {NEAR.map((x, i) => (
              <button
                key={x.id}
                aria-label={x.name}
                aria-pressed={region.at === i}
                type="button"
                onClick={() => region.choose(i)}
              >
                {x.id.toUpperCase()}
              </button>
            ))}
          </div>
          <Swap id={r.id}>
            <b className="tabular">{r.price}</b>
            <span>Pro in {r.name}</span>
          </Swap>
        </div>
        <h3>A fair price where you live</h3>
        <p>Pro costs what makes sense in your country.</p>
      </Reveal>
    </div>
  );
}

/** Two lines that fade to the next pair when the choice changes. */
function Swap({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div className="lp-swap">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={id}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          initial={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.28, ease: EASE }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---- Version B: one sentence, with the two promises as lit pills ---- */

function Sentence() {
  return (
    <Reveal className="lp-says" delay={0.1}>
      <span className="lp-says__lead">Both plans come with</span>
      <p>
        <span className="lp-says__pill">
          <Glass name="assistant" size={22} />
          your choice of AI model
        </span>
        and
        <span className="lp-says__pill">
          <Glass name="earth" size={22} />
          a price set for your country
        </span>
      </p>
      <small>Pick a model by preference, budget or local law. Change it whenever you like.</small>
    </Reveal>
  );
}

/* ---- Version C: one panel that works like the real settings ---- */

function Console() {
  const [model, setModel] = useState(1);
  const [region, setRegion] = useState(0);

  return (
    <Reveal className="lp-flat lp-console" delay={0.1}>
      <div className="lp-console__row">
        <span className="lp-vow__icon">
          <Glass name="assistant" size={22} />
        </span>
        <div className="lp-console__what">
          <h3>Your choice of AI</h3>
          <p>By preference, budget or local law</p>
        </div>
        <div aria-label="AI model" className="lp-seg" role="group">
          {MODELS.map((x, i) => (
            <button key={x.id} aria-pressed={model === i} type="button" onClick={() => setModel(i)}>
              {x.name}
            </button>
          ))}
        </div>
        <Swap id={MODELS[model].id}>
          <span>{MODELS[model].note}</span>
        </Swap>
      </div>

      <div className="lp-console__row">
        <span className="lp-vow__icon">
          <Glass name="earth" size={22} />
        </span>
        <div className="lp-console__what">
          <h3>A fair price where you live</h3>
          <p>Pro, priced for your country</p>
        </div>
        <div aria-label="Region" className="lp-seg" role="group">
          {REGIONS.map((x, i) => (
            <button key={x.id} aria-label={x.name} aria-pressed={region === i} type="button" onClick={() => setRegion(i)}>
              {x.id.toUpperCase()}
            </button>
          ))}
        </div>
        <Swap id={REGIONS[region].id}>
          <span>
            <b className="tabular">{REGIONS[region].price}</b> a month
          </span>
        </Swap>
      </div>
    </Reveal>
  );
}
