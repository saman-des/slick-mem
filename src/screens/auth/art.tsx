import type { CSSProperties } from "react";

import { GrainGradient, Warp } from "@paper-design/shaders-react";

/**
 * The artwork for the first-run screens. Both pieces are painted by small GPU
 * shaders (Paper Shaders, Apache-2.0), so they have real grain and flow
 * instead of flat CSS gradients. For the native app, export them as still
 * images or short loops.
 */

/** Slow, marbled blue silk. Used as the backdrop. */
export function Silk({ style, dim = 1, speed = 0.22 }: { style?: CSSProperties; dim?: number; speed?: number }) {
  return (
    <Warp
      colors={["#01030f", "#06155c", "#1b49ea", "#74adff"]}
      distortion={0.32}
      proportion={0.36}
      rotation={24}
      scale={1.5}
      shape="checks"
      shapeScale={0.08}
      softness={1}
      speed={speed}
      style={{ position: "absolute", inset: 0, opacity: dim, ...style }}
      swirl={0.86}
      swirlIterations={11}
    />
  );
}

/**
 * The same silk as a still picture (public/art/silk.jpg, a frame of the shader
 * above). Use this wherever the silk is only a quiet glow behind a form.
 *
 * Why it exists: a browser allows about 16 live shaders on one page, and
 * switches off the oldest ones beyond that. The board shows every screen at
 * once, so only the screens where the movement matters (Splash, Welcome, the
 * "done" and "building" screens) keep the live <Silk />.
 */
export function SilkStill({ style, dim = 1 }: { style?: CSSProperties; dim?: number }) {
  return (
    <img
      alt=""
      draggable={false}
      src="/art/silk.jpg"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "top",
        opacity: dim,
        ...style,
      }}
    />
  );
}

/**
 * A grainy, airbrushed planet. The shader paints the surface; the round edge is
 * a plain CSS circle so it stays perfectly smooth, with a rim of light behind it.
 * `horizon` fades the planet into the dark below its upper edge.
 */
export function Planet({ size, style, horizon = false }: { size: number; style?: CSSProperties; horizon?: boolean }) {
  const fade = horizon ? "linear-gradient(to bottom, #000 0%, #000 9%, transparent 40%)" : undefined;

  return (
    <>
      <div
        className={horizon ? "onb-rim onb-rim--horizon" : "onb-rim"}
        style={{ position: "absolute", width: size, height: size, ...style }}
      />
      <div
        style={{
          position: "absolute",
          width: size,
          height: size,
          overflow: "hidden",
          borderRadius: "50%",
          WebkitMaskImage: fade,
          maskImage: fade,
          ...style,
        }}
      >
        <GrainGradient
          colorBack="#0a1f8a"
          colors={["#0a1f8a", "#2c68ff", "#8cc0ff", "#eaf4ff"]}
          intensity={0.3}
          maxPixelCount={2400 * 2400}
          minPixelRatio={2}
          noise={0.2}
          scale={1.24}
          shape="sphere"
          softness={0.9}
          speed={0.3}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </>
  );
}
