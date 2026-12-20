"use client";

import { useEffect, useRef } from "react";
import {
  getMantaState,
  hydrateMantaStore,
  subscribeMantaState,
} from "@/lib/mantaStore";

/**
 * Design constraints (non-negotiable monochrome editorial brief):
 * - No accent colors: pure monochrome luminance ramp anchored on #000000,
 *   #9E9E9E, and #BBBBBB (inverted pure grayscale in light mode).
 * - Monospace upright screen-space glyph grid.
 * - Flat rendering only: zero shadows, zero glows, zero gradients, zero blur.
 * - Ambient looping wing undulation & serene cursor-guided gliding.
 */
export const MANTA_CONFIG = {
  cellW: 5,
  cellH: 7,
  font: '700 8px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
  desktopRadius: 138,
  mobileRadius: 102,
  cruiseSpeed: 54,
  followSpeed: 118,
  turnRate: 2.35,
  maxWakeParticles: 340,
  maxHistoryPoints: 28,
  wingCycleRadPerSec: 1.45,
  rippleCooldownMs: 140,
} as const;

const GLYPH_RAMP = " .,:;-=+*xX#";
const WAKE_GLYPHS = [".", ".", ".", ":", ":", "-", "+", "x"] as const;
const RIPPLE_GLYPHS = [".", ":", "+", "x"] as const;

/** Strictly neutral grayscale tones — zero hue accents, zero shadows/glows. */
const SHADES_DARK = [
  "#2E2E2E",
  "#474747",
  "#636363",
  "#808080",
  "#9E9E9E",
  "#BBBBBB",
  "#DEDEDE",
] as const;

const SHADES_LIGHT = [
  "#D4D4D4",
  "#B5B5B5",
  "#969696",
  "#737373",
  "#525252",
  "#333333",
  "#111111",
] as const;

interface WakeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  glyph: string;
  shadeBase: number;
}

interface PathSample {
  x: number;
  y: number;
  heading: number;
}

interface DirtyRect {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(Math.max(v, min), max);
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function normalizeAngle(rad: number): number {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/** Fast deterministic screen-space hash in `[0, 1]` without `Math.sin`. */
function cellHash(col: number, row: number): number {
  let h = (Math.imul(col, 374761393) + Math.imul(row, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function readViewport(): { width: number; height: number } {
  const width =
    document.documentElement.clientWidth ||
    window.visualViewport?.width ||
    1;
  const height =
    document.documentElement.clientHeight ||
    window.visualViewport?.height ||
    1;
  return {
    width: Math.max(1, Math.round(width)),
    height: Math.max(1, Math.round(height)),
  };
}

/**
 * Evaluates a single local point `(u, v)` against the procedural 2.5D
 * Mobula birostris surface:
 *  - `u`: forward axis (+ snout/cephalic fins, - trailing edge/tail)
 *  - `v`: wingspan axis (-1..1)
 */
function evalMantaSurface(
  u: number,
  v: number,
  timeSec: number,
  bankAngle: number,
  tailBend: number
): { lum: number; density: number } | null {
  const cosB = Math.max(0.58, Math.cos(bankAngle));
  const vRaw = v / cosB;
  const av = Math.abs(vRaw);
  if (av > 1.06) return null;

  const wingPhase =
    timeSec * MANTA_CONFIG.wingCycleRadPerSec - av * 2.25 - (0.35 - u) * 1.55;
  const wingFlex = Math.sin(wingPhase);
  const uAdj = u + 0.065 * wingFlex * Math.pow(av, 1.45);

  let lead =
    0.29 - 0.82 * Math.pow(av, 1.38) + 0.14 * Math.sin(Math.min(1, av) * Math.PI * 0.85);
  let trail =
    -0.34 -
    0.22 * Math.pow(av, 1.65) +
    0.16 * Math.sin(Math.min(1, av) * Math.PI * 0.92) -
    0.09 * Math.exp(-Math.pow((av - 0.17) / 0.12, 2));

  const tipBlend = smoothstep(0.76, 1.0, av);
  const tipU = -0.53;
  lead = lead * (1 - tipBlend) + tipU * tipBlend;
  trail = trail * (1 - tipBlend) + (tipU - 0.015) * tipBlend;

  let bestLum = 0;
  let density = 0;
  let hit = false;

  if (av <= 1.0 && uAdj <= lead && uAdj >= trail) {
    hit = true;
    const span = Math.max(0.015, lead - trail);
    const cu = (uAdj - trail) / span;

    const ridge = Math.exp(-Math.pow(av / 0.24, 2));
    const dwaveDv = -2.25 * Math.cos(wingPhase) * (vRaw >= 0 ? 1 : -1);
    const zSlopeV =
      dwaveDv * Math.pow(av, 1.15) * 0.35 -
      vRaw * (ridge * 3.8 + 0.22) +
      Math.sin(bankAngle) * 0.9;
    const zSlopeU =
      (0.55 - cu) * 0.72 +
      Math.cos(timeSec * MANTA_CONFIG.wingCycleRadPerSec - av * 2.25) * 0.18;

    const nx = -zSlopeU;
    const ny = -zSlopeV;
    const nz = 1.0;
    const invLen = 1 / Math.hypot(nx, ny, nz);
    const dot = Math.max(0, (nx * 0.54 - ny * 0.26 + nz * 0.8) * invLen);

    const leadRim = smoothstep(0.64, 0.99, cu) * 0.58;
    const rearRim = smoothstep(0.18, 0.0, cu) * 0.28 * (1 - 0.5 * av);
    const midHollow = 0.38 + 0.62 * smoothstep(0.24, 0.86, cu);
    const dorsalBand = 0.34 * ridge * smoothstep(0.12, 0.85, cu);
    const rib = 0.86 + 0.14 * Math.sin(uAdj * 32 + av * 8);
    const mouthCut =
      1 -
      0.45 *
        Math.exp(
          -Math.pow((uAdj - 0.2) / 0.06, 2) - Math.pow(av / 0.08, 2)
        );

    let lum =
      (0.2 + 0.64 * dot * midHollow + leadRim + rearRim + dorsalBand) *
      rib *
      mouthCut;
    if (cu > 0.9) {
      lum = Math.max(lum, 0.86 * (1 - 0.22 * av));
    }

    bestLum = clamp(lum, 0, 1);
    density = clamp(
      smoothstep(0, 0.55, cu) * 0.88 +
        0.22 * ridge +
        0.28 * (1 - cu) * rearRim,
      0.22,
      1
    );
    if (cu > 0.82) density = 1;
  }

  if (av >= 0.045 && av <= 0.205 && uAdj >= 0.16 && uAdj <= 0.56) {
    const ht = (uAdj - 0.18) / 0.36;
    if (ht >= 0 && ht <= 1) {
      const centerV = 0.135 - 0.055 * Math.pow(ht, 1.45);
      const halfW = 0.046 * (1 - 0.62 * ht);
      const d = Math.abs(av - centerV);
      if (d <= halfW) {
        hit = true;
        const hornLum = (0.72 + 0.28 * (1 - d / halfW)) * (1 - 0.18 * ht);
        if (hornLum > bestLum) bestLum = hornLum;
        density = 1;
      }
    }
  }

  if (uAdj >= -1.55 && uAdj <= -0.32) {
    const st = (-0.32 - uAdj) / 1.23;
    const tailV =
      Math.sin(st * 4.5 - timeSec * 1.9) * (0.025 + 0.12 * st * st) +
      tailBend * st * st * 0.58;
    const halfW = 0.032 * Math.pow(1 - st, 1.8) + 0.006;
    const d = Math.abs(vRaw - tailV);
    if (d <= halfW) {
      hit = true;
      const tailLum = (0.78 - 0.52 * st) * (0.7 + 0.3 * (1 - d / halfW));
      if (tailLum > bestLum) bestLum = tailLum;
      density = Math.max(density, 0.88);
    }
  }

  return hit ? { lum: bestLum, density } : null;
}

/**
 * Floating ambient ASCII Manta Ray (`Mobula birostris`) rendered onto an
 * upright screen-space monospace glyph field. Optimized with dirty-rect clears,
 * integer stipple hashing, shade-bucketed wake draws, and cached theme observer.
 */
export function AsciiManta() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    hydrateMantaStore();
    let userEnabled = getMantaState().enabled;
    let isDark = document.documentElement.classList.contains("dark");

    let disposed = false;
    let viewportW = 1;
    let viewportH = 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = mediaQuery.matches;

    const getRadius = () =>
      viewportW < 640 ? MANTA_CONFIG.mobileRadius : MANTA_CONFIG.desktopRadius;

    const getShades = () => (isDark ? SHADES_DARK : SHADES_LIGHT);

    const applyFontState = () => {
      ctx.font = MANTA_CONFIG.font;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
    };

    const resizeCanvas = () => {
      const size = readViewport();
      viewportW = size.width;
      viewportH = size.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.round(viewportW * dpr));
      canvas.height = Math.max(1, Math.round(viewportH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      applyFontState();
      prevDirty = null;
    };

    let prevDirty: DirtyRect | null = null;
    resizeCanvas();

    let x = viewportW * 0.68;
    let y = viewportH * 0.56;
    let heading = -0.35;
    let bankAngle = 0;
    let smoothedOmega = 0;
    let speed = MANTA_CONFIG.cruiseSpeed;

    let cursorX = viewportW * 0.62;
    let cursorY = viewportH * 0.48;
    let hasCursor = false;
    let cursorIdleSec = 99;
    let timeSec = 0;
    let spawnAccum = 0;
    let lastRippleMs = 0;

    const wake: WakeParticle[] = [];
    const wakeBuckets: { glyph: string; gx: number; gy: number }[][] = Array.from(
      { length: SHADES_DARK.length },
      () => []
    );
    const history: PathSample[] = [];
    let rafId: number | null = null;
    let lastFrameMs = 0;

    const spawnWakeAt = (
      px: number,
      py: number,
      vx: number,
      vy: number,
      life: number,
      glyph: string,
      shadeBase: number
    ) => {
      if (wake.length >= MANTA_CONFIG.maxWakeParticles) {
        wake.shift();
      }
      wake.push({ x: px, y: py, vx, vy, age: 0, life, glyph, shadeBase });
    };

    const drawMantaGrid = (
      cx: number,
      cy: number,
      ang: number,
      bank: number,
      t: number,
      tailBend: number,
      radius: number,
      shades: readonly string[],
      bounds: DirtyRect
    ) => {
      const { cellW, cellH } = MANTA_CONFIG;
      const cosH = Math.cos(ang);
      const sinH = Math.sin(ang);

      const minCol = Math.max(0, Math.floor((cx - radius * 1.65) / cellW));
      const maxCol = Math.min(
        Math.floor(viewportW / cellW),
        Math.ceil((cx + radius * 1.65) / cellW)
      );
      const minRow = Math.max(0, Math.floor((cy - radius * 1.65) / cellH));
      const maxRow = Math.min(
        Math.floor(viewportH / cellH),
        Math.ceil((cy + radius * 1.65) / cellH)
      );

      bounds.x0 = Math.min(bounds.x0, minCol * cellW - 2);
      bounds.y0 = Math.min(bounds.y0, minRow * cellH - 2);
      bounds.x1 = Math.max(bounds.x1, (maxCol + 2) * cellW + 4);
      bounds.y1 = Math.max(bounds.y1, (maxRow + 2) * cellH + 4);

      let lastShade = "";
      for (let row = minRow; row <= maxRow; row += 1) {
        const py = row * cellH + cellH * 0.5;
        const dy = (py - cy) / radius;
        for (let col = minCol; col <= maxCol; col += 1) {
          const px = col * cellW + cellW * 0.5;
          const dx = (px - cx) / radius;

          const u = dx * cosH + dy * sinH;
          const v = -dx * sinH + dy * cosH;

          const res = evalMantaSurface(u, v, t, bank, tailBend);
          if (!res) continue;

          const dither = cellHash(col, row);
          if (res.density < 0.96 && dither > res.density) continue;

          const val = clamp(res.lum + (dither - 0.5) * 0.08, 0, 1);
          const ch = GLYPH_RAMP[Math.floor(val * (GLYPH_RAMP.length - 1))];
          if (ch === " ") continue;

          const shade =
            shades[
              Math.min(shades.length - 1, Math.floor(val * shades.length))
            ];
          if (shade !== lastShade) {
            ctx.fillStyle = shade;
            lastShade = shade;
          }
          ctx.fillText(ch, col * cellW, row * cellH);
        }
      }
    };

    const drawStaticReducedMotion = () => {
      ctx.clearRect(0, 0, viewportW, viewportH);
      prevDirty = null;
      if (!userEnabled) return;
      const shades = getShades();
      const radius = getRadius();
      const sx = Math.max(radius, viewportW - radius * 1.15);
      const sy = Math.max(radius, viewportH - radius * 1.35);
      const bounds: DirtyRect = {
        x0: viewportW,
        y0: viewportH,
        x1: 0,
        y1: 0,
      };
      applyFontState();
      drawMantaGrid(sx, sy, -0.18, 0.1, 1.1, 0, radius, shades, bounds);
    };

    const renderFrame = (timestamp: number) => {
      if (disposed || document.hidden || !userEnabled || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const rawDt =
        lastFrameMs > 0 ? (timestamp - lastFrameMs) / 1000 : 1 / 60;
      lastFrameMs = timestamp;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);
      timeSec += dt;
      cursorIdleSec += dt;

      const radius = getRadius();

      let targetX: number;
      let targetY: number;
      let desiredSpeed: number;

      if (hasCursor && cursorIdleSec < 4.5) {
        const orbitAng = timeSec * 0.65;
        targetX = cursorX + Math.cos(orbitAng) * 58;
        targetY = cursorY + Math.sin(orbitAng) * 34;
        const dist = Math.hypot(targetX - x, targetY - y);
        desiredSpeed = clamp(
          MANTA_CONFIG.cruiseSpeed + dist * 0.42,
          MANTA_CONFIG.cruiseSpeed,
          MANTA_CONFIG.followSpeed
        );
      } else {
        const baseCx = hasCursor ? cursorX : viewportW * 0.52;
        const baseCy = hasCursor ? cursorY : viewportH * 0.5;
        const spanX = Math.min(viewportW * 0.34, 340);
        const spanY = Math.min(viewportH * 0.24, 210);
        targetX = clamp(
          baseCx + Math.sin(timeSec * 0.24) * spanX,
          90,
          Math.max(90, viewportW - 90)
        );
        targetY = clamp(
          baseCy + Math.sin(timeSec * 0.48 + 0.8) * spanY,
          90,
          Math.max(90, viewportH - 90)
        );
        desiredSpeed = MANTA_CONFIG.cruiseSpeed;
      }

      const dxT = targetX - x;
      const dyT = targetY - y;
      const desiredHeading = Math.atan2(dyT, dxT);
      const headingErr = normalizeAngle(desiredHeading - heading);
      const maxTurn = MANTA_CONFIG.turnRate * dt;
      const turnDelta = clamp(headingErr * 2.2 * dt, -maxTurn, maxTurn);
      heading = normalizeAngle(heading + turnDelta);

      const instOmega = dt > 0.001 ? turnDelta / dt : 0;
      smoothedOmega += (instOmega - smoothedOmega) * (1 - Math.exp(-5 * dt));
      bankAngle = clamp(smoothedOmega * 0.42, -0.58, 0.58);

      speed += (desiredSpeed - speed) * (1 - Math.exp(-3.2 * dt));
      x += Math.cos(heading) * speed * dt;
      y += Math.sin(heading) * speed * dt;

      const pad = 40;
      if (x < -pad) x = viewportW + pad;
      if (x > viewportW + pad) x = -pad;
      if (y < -pad) y = viewportH + pad;
      if (y > viewportH + pad) y = -pad;

      history.push({ x, y, heading });
      if (history.length > MANTA_CONFIG.maxHistoryPoints) {
        history.shift();
      }
      let tailBend = 0;
      if (history.length >= 2) {
        const old = history[0];
        tailBend = clamp(normalizeAngle(heading - old.heading) * 0.65, -0.55, 0.55);
      }

      spawnAccum += dt * (speed * 0.42);
      const cosH = Math.cos(heading);
      const sinH = Math.sin(heading);
      while (spawnAccum >= 1) {
        spawnAccum -= 1;
        const av = Math.pow(Math.random(), 0.72);
        const side = Math.random() < 0.5 ? -1 : 1;
        const u = -0.22 - 0.34 * Math.pow(av, 1.3) + (Math.random() - 0.5) * 0.25;
        const v = side * av * (0.98 + Math.random() * 0.08);
        const wx = x + (u * cosH - v * sinH) * radius;
        const wy = y + (u * sinH + v * cosH) * radius;
        const glyph =
          WAKE_GLYPHS[Math.floor(Math.random() * WAKE_GLYPHS.length)];
        spawnWakeAt(
          wx,
          wy,
          -cosH * (10 + Math.random() * 14) + (Math.random() - 0.5) * 12,
          -sinH * (10 + Math.random() * 14) + (Math.random() - 0.5) * 12,
          1.4 + Math.random() * 1.6,
          glyph,
          0.35 + (1 - av) * 0.45
        );
      }

      const shades = getShades();
      const { cellW, cellH } = MANTA_CONFIG;

      // Clear only previous frame's dirty rectangle to minimize GPU overdraw.
      if (prevDirty) {
        const cx0 = Math.max(0, Math.floor(prevDirty.x0));
        const cy0 = Math.max(0, Math.floor(prevDirty.y0));
        const cx1 = Math.min(viewportW, Math.ceil(prevDirty.x1));
        const cy1 = Math.min(viewportH, Math.ceil(prevDirty.y1));
        if (cx1 > cx0 && cy1 > cy0) {
          ctx.clearRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
        }
      } else {
        ctx.clearRect(0, 0, viewportW, viewportH);
      }

      const nextDirty: DirtyRect = {
        x0: viewportW,
        y0: viewportH,
        x1: 0,
        y1: 0,
      };

      // 1. Bucket wake particles by shade to minimize fillStyle state changes.
      for (const bucket of wakeBuckets) bucket.length = 0;

      for (let i = wake.length - 1; i >= 0; i -= 1) {
        const p = wake[i];
        p.age += dt;
        if (p.age >= p.life) {
          wake.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const drag = 1 - Math.min(0.6, dt * 1.1);
        p.vx *= drag;
        p.vy *= drag;

        const fade = Math.max(0, 1 - p.age / p.life);
        const intensity = fade * p.shadeBase;
        if (intensity < 0.06) continue;

        const shadeIdx = Math.min(
          shades.length - 2,
          Math.max(0, Math.floor(intensity * (shades.length - 1)))
        );
        const gx = Math.round(p.x / cellW) * cellW;
        const gy = Math.round(p.y / cellH) * cellH;
        nextDirty.x0 = Math.min(nextDirty.x0, gx - 2);
        nextDirty.y0 = Math.min(nextDirty.y0, gy - 2);
        nextDirty.x1 = Math.max(nextDirty.x1, gx + cellW + 4);
        nextDirty.y1 = Math.max(nextDirty.y1, gy + cellH + 4);

        wakeBuckets[shadeIdx].push({
          glyph: fade < 0.3 ? "." : p.glyph,
          gx,
          gy,
        });
      }

      for (let s = 0; s < wakeBuckets.length; s += 1) {
        const bucket = wakeBuckets[s];
        if (bucket.length === 0) continue;
        ctx.fillStyle = shades[s];
        for (let i = 0; i < bucket.length; i += 1) {
          const item = bucket[i];
          ctx.fillText(item.glyph, item.gx, item.gy);
        }
      }

      // 2. Main procedural ASCII Mobula birostris glyph field
      drawMantaGrid(x, y, heading, bankAngle, timeSec, tailBend, radius, shades, nextDirty);
      prevDirty = nextDirty.x1 > nextDirty.x0 ? nextDirty : null;

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (
        disposed ||
        document.hidden ||
        !userEnabled ||
        prefersReducedMotion ||
        rafId !== null
      ) {
        return;
      }
      lastFrameMs = 0;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastFrameMs = 0;
    };

    const syncMode = () => {
      if (!userEnabled) {
        stopLoop();
        wake.length = 0;
        prevDirty = null;
        ctx.clearRect(0, 0, viewportW, viewportH);
        return;
      }
      if (prefersReducedMotion) {
        stopLoop();
        wake.length = 0;
        drawStaticReducedMotion();
        return;
      }
      startLoop();
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReducedMotion && userEnabled) {
        drawStaticReducedMotion();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handlePointerMove = (event: PointerEvent) => {
      if (!userEnabled || prefersReducedMotion) return;
      hasCursor = true;
      cursorX = event.clientX;
      cursorY = event.clientY;
      cursorIdleSec = 0;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!userEnabled || prefersReducedMotion) return;
      const now = performance.now();
      if (now - lastRippleMs < MANTA_CONFIG.rippleCooldownMs) return;
      lastRippleMs = now;

      hasCursor = true;
      cursorX = event.clientX;
      cursorY = event.clientY;
      cursorIdleSec = 0;

      const count = 16;
      for (let i = 0; i < count; i += 1) {
        const a = (i / count) * Math.PI * 2 + Math.random() * 0.25;
        const spd = 28 + Math.random() * 26;
        spawnWakeAt(
          event.clientX + Math.cos(a) * 6,
          event.clientY + Math.sin(a) * 6,
          Math.cos(a) * spd,
          Math.sin(a) * spd,
          0.7 + Math.random() * 0.45,
          RIPPLE_GLYPHS[i % RIPPLE_GLYPHS.length],
          0.78
        );
      }
    };

    const handleResize = () => {
      resizeCanvas();
      if (prefersReducedMotion) {
        drawStaticReducedMotion();
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        syncMode();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      syncMode();
    };

    const unsubscribe = subscribeMantaState(() => {
      userEnabled = getMantaState().enabled;
      syncMode();
    });

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.visualViewport?.addEventListener("resize", handleResize, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibility);
    mediaQuery.addEventListener("change", handleMotionChange);

    syncMode();

    return () => {
      disposed = true;
      stopLoop();
      themeObserver.disconnect();
      unsubscribe();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
      window.visualViewport?.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full select-none"
    />
  );
}

export default AsciiManta;
