import { useEffect, useRef } from "react";

/**
 * The memory, drawn as a globe of small lights: each dot stands for something
 * Slick remembers. It is the planet from "Building your memory", seen close up.
 *
 * Drawn on a plain 2D canvas (no shader), so any number of these can sit on
 * the board. For the native app, export it as a short loop.
 */

const COUNT = 620;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Evenly spread points on a ball. A few are "sparks": brighter, and they twinkle. */
const POINTS = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - ((i + 0.5) / COUNT) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * GOLDEN;
  return { x: Math.cos(a) * r, y, z: Math.sin(a) * r, spark: i % 37 === 11, phase: (i * 0.618) % 1 };
});

/** Where the light comes from: up and to the left, a little in front. */
const LIGHT = { x: -0.52, y: -0.6, z: 0.61 };

export function Globe({ size, spin = true }: { size: number; spin?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    const R = size / 2 - 4;
    // Leaning toward the viewer and to one side, to match the orbit rings.
    const lean = 0.42;
    const roll = -0.24;
    const [cl, sl, cr, sr] = [Math.cos(lean), Math.sin(lean), Math.cos(roll), Math.sin(roll)];

    const still = !spin || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const turn = 0.7 + t * 0.1;
      const [ct, st] = [Math.cos(turn), Math.sin(turn)];

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      for (const p of POINTS) {
        // Spin round the pole, lean the pole toward the viewer, then roll it sideways.
        const x1 = p.x * ct + p.z * st;
        const z1 = -p.x * st + p.z * ct;
        const y2 = p.y * cl - z1 * sl;
        const z2 = p.y * sl + z1 * cl;
        const x3 = x1 * cr - y2 * sr;
        const y3 = x1 * sr + y2 * cr;

        const depth = (z2 + 1) / 2;
        const lit = Math.max(0, x3 * LIGHT.x + y3 * LIGHT.y + z2 * LIGHT.z);
        const px = size / 2 + x3 * R;
        const py = size / 2 + y3 * R;

        if (p.spark && z2 > -0.1) {
          const pulse = 0.55 + 0.45 * Math.sin(t * 1.6 + p.phase * 6.283);
          const glow = ctx.createRadialGradient(px, py, 0, px, py, 7);
          glow.addColorStop(0, `rgb(235 244 255 / ${0.55 * pulse * (0.4 + depth * 0.6)})`);
          glow.addColorStop(1, "rgb(120 170 255 / 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(px - 7, py - 7, 14, 14);
          ctx.fillStyle = `rgb(255 255 255 / ${0.5 + 0.5 * pulse})`;
          ctx.beginPath();
          ctx.arc(px, py, 1.5 + depth * 0.5, 0, 6.283);
          ctx.fill();
          continue;
        }

        const alpha = (0.1 + 0.9 * depth ** 2) * (0.42 + 0.58 * lit);
        const mix = Math.min(1, lit * 1.15);
        ctx.fillStyle = `rgb(${Math.round(96 + 150 * mix)} ${Math.round(150 + 96 * mix)} 255 / ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, 0.55 + depth * 0.85, 0, 6.283);
        ctx.fill();
      }

      if (!still) frame = requestAnimationFrame(draw);
    };

    draw(start);
    return () => cancelAnimationFrame(frame);
  }, [size, spin]);

  return (
    <span aria-hidden="true" className="m-globe" style={{ width: size, height: size }}>
      <canvas ref={ref} style={{ width: size, height: size }} />
    </span>
  );
}
