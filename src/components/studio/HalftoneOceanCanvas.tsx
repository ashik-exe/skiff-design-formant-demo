import { useEffect, useRef } from "react";

export interface HalftoneConfig {
  pitch: number;
  speed: number;
  amplitude: number;
  interactive: boolean;
}

export const DEFAULT_HALFTONE_CONFIG: HalftoneConfig = {
  pitch: 5,
  speed: 1,
  amplitude: 1,
  interactive: true,
};

const BAYER_4X4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
] as const;

interface Ripple {
  x: number;
  y: number;
  born: number;
}

function cellHash(col: number, row: number): number {
  let n = col * 374761393 + row * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}

export function HalftoneOceanCanvas({
  config,
  boatRef,
  rippleSignal,
}: {
  config: HalftoneConfig;
  boatRef: React.RefObject<HTMLDivElement | null>;
  rippleSignal: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const configRef = useRef<HalftoneConfig>(config);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.65,
    active: false,
  });
  const ripplesRef = useRef<Ripple[]>([]);

  configRef.current = config;

  useEffect(() => {
    if (rippleSignal > 0) {
      ripplesRef.current.push({ x: 0.5, y: 0.77, born: performance.now() });
    }
  }, [rippleSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pointerRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
          active: true,
        };
      } else {
        pointerRef.current.active = false;
      }
    };

    const onDown = (e: PointerEvent) => {
      if (!configRef.current.interactive) return;
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        ripplesRef.current.push({
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
          born: performance.now(),
        });
        if (ripplesRef.current.length > 5) {
          ripplesRef.current.shift();
        }
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    const render = (now: number) => {
      const cfg = configRef.current;
      const pitch = Math.max(4, Math.min(9, Math.round(cfg.pitch)));
      const t = prefersReducedMotion ? 0 : (now * 0.001) * cfg.speed;
      const amp = cfg.amplitude;

      // Pure white studio canvas base so hero melts into page below
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);

      // Clean out expired ripples
      ripplesRef.current = ripplesRef.current.filter((r) => now - r.born < 1800);
      const ripples = ripplesRef.current;
      const ptr = pointerRef.current;

      const cols = Math.ceil(width / pitch);
      const rows = Math.ceil(height / pitch);

      // Compute wave crest per column once per frame
      const crestArr = new Float32Array(cols);
      const bandArr = new Float32Array(cols);
      const baseOffset = width < 640 ? 0.095 : 0.045;

      for (let c = 0; c < cols; c++) {
        const u = c / Math.max(1, cols - 1);
        // Asymmetric studio sweep: soft dip in center, higher plume on right
        const centerBasin = 0.085 * Math.sin(u * Math.PI);
        const rightLift = -0.145 * Math.pow(Math.max(0, u - 0.45) / 0.55, 1.85);
        const leftLift = -0.028 * Math.pow(Math.max(0, 0.32 - u) / 0.32, 1.6);
        const tideA = 0.017 * amp * Math.sin(u * 6.2 + t * 0.85);
        const tideB = 0.009 * amp * Math.cos(u * 11.4 - t * 1.15);
        crestArr[c] =
          0.56 + baseOffset + centerBasin + rightLift + leftLift + tideA + tideB;
        // Right side has a wider frothy halftone dissolve, center has rich dither bed
        bandArr[c] = 0.32 + 0.09 * Math.sin(u * Math.PI * 1.35);
      }

      // Paint solid cobalt sky above the highest wave point with vertical depth
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.78);
      skyGrad.addColorStop(0, "#1237d8");
      skyGrad.addColorStop(0.55, "#1f50f4");
      skyGrad.addColorStop(1, "#3b72ff");

      let minCrestY = height;
      for (let c = 0; c < cols; c++) {
        const y = (crestArr[c] ?? 0.56) * height;
        if (y < minCrestY) minCrestY = y;
      }
      const solidBottom = Math.max(0, Math.floor((minCrestY - pitch) / pitch) * pitch);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, solidBottom);

      // Subtle crisp pixel weave texture over solid sky
      ctx.fillStyle = "rgba(255, 255, 255, 0.038)";
      for (let x = 0; x < width; x += pitch) {
        ctx.fillRect(x, 0, 1, solidBottom);
      }
      for (let y = 0; y < solidBottom; y += pitch) {
        ctx.fillRect(0, y, width, 1);
      }

      const startRow = Math.max(0, Math.floor(solidBottom / pitch));

      // Render ordered Bayer halftone pixel wave from solidBottom down to bottom
      for (let r = startRow; r < rows; r++) {
        const y = r * pitch;
        const v = y / height;
        // Smooth fade guarantee at very bottom edge
        const bottomFade = v > 0.9 ? Math.max(0, 1 - (v - 0.9) / 0.095) : 1;
        if (bottomFade <= 0.001) continue;

        // Color shifts smoothly from vibrant electric cobalt to luminous azure sky
        const colMix = Math.min(1, Math.max(0, (v - 0.42) / 0.46));
        const red = Math.round(28 + colMix * 40);
        const green = Math.round(76 + colMix * 58);
        const blue = Math.round(244 + colMix * 11);
        ctx.fillStyle = `rgb(${red},${green},${blue})`;

        for (let c = 0; c < cols; c++) {
          const crest = crestArr[c] ?? 0.56;
          const band = bandArr[c] ?? 0.34;
          let density = 1 - (v - crest) / band;

          if (cfg.interactive && ptr.active) {
            const u = c / Math.max(1, cols - 1);
            const dx = (u - ptr.x) * (width / height);
            const dy = v - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 0.24) {
              const influence = (1 - dist / 0.24) ** 2;
              density += influence * 0.19 * Math.cos(dist * 28 - t * 4);
            }
          }

          for (let i = 0; i < ripples.length; i++) {
            const rip = ripples[i];
            if (!rip) continue;
            const age = (now - rip.born) / 1000;
            const u = c / Math.max(1, cols - 1);
            const dx = (u - rip.x) * (width / height);
            const dy = v - rip.y;
            const dist = Math.hypot(dx, dy);
            const radius = age * 0.65;
            const delta = Math.abs(dist - radius);
            if (delta < 0.065) {
              const wave = Math.cos((delta / 0.065) * Math.PI * 0.5) * Math.max(0, 1 - age / 1.8);
              density += wave * 0.28;
            }
          }

          density = Math.max(0, Math.min(1, density)) * bottomFade;
          if (density <= 0.025) continue;

          const x = c * pitch;
          if (density >= 0.97) {
            ctx.fillRect(x, y, pitch, pitch);
            continue;
          }

          // Crisp ordered Bayer matrix + fine organic mist in lower densities
          const bayerVal = ((BAYER_4X4[(r & 3) * 4 + (c & 3)] ?? 0) + 0.5) / 16;
          const mist = density < 0.42 ? (cellHash(c, r) - 0.5) * 0.24 : 0;
          const effective = density + mist;

          if (effective > bayerVal * 0.88) {
            // Dense zone renders crisp square grid with 1px breathing gap; tail shrinks to fine specks
            const size =
              density > 0.62
                ? Math.max(2, pitch - 1)
                : density > 0.3
                  ? Math.max(2, pitch - 1.5)
                  : Math.max(1.5, pitch - 2.2);
            const offset = (pitch - size) * 0.5;
            ctx.fillRect(x + offset, y + offset, size, size);
          }
        }
      }

      // Synchronize the pixel sailboat bob & tilt directly with the center wave
      const boat = boatRef.current;
      if (boat) {
        const bobY = prefersReducedMotion
          ? 0
          : Math.sin(t * 1.45) * 4.5 * amp + Math.cos(t * 0.9) * 1.8 * amp;
        const tilt = prefersReducedMotion ? 0 : Math.cos(t * 1.45) * 3.2 * amp;
        const shiftX =
          cfg.interactive && ptr.active && !prefersReducedMotion ? (ptr.x - 0.5) * 14 : 0;
        boat.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${bobY.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [boatRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}