"use client";

import { useEffect, useRef } from "react";
import {
  EMOJI_FONT_STACK,
  FALLBACK_SHOE_PALETTES,
  SHATTER_EMOJI_POOL,
  ShuffleBag,
  renderFallbackShoeCanvas,
  type WeightedItem,
} from "@/components/pixel-shatter-sprites";

export const PIXEL_SHATTER_CONFIG = {
  /** Candidate custom sprite paths under `/public/asics/`. */
  sprites: [
    "/asics/shoe-1.png",
    "/asics/shoe-2.png",
    "/asics/shoe-3.png",
  ] as readonly string[],
  /** Weight assigned to each custom image loaded from `/public/asics/`. */
  customSpriteWeight: 2,
  /** Random display size range per click (CSS px). */
  displaySize: [56, 84] as readonly [number, number],
  /** Reference size used when caching normalized pixel blocks (CSS px). */
  referenceDisplaySize: 72,
  /** Sampled pixel-block size at reference display scale (CSS px, 3-4 recommended). */
  sampleBlockSize: 3.5,
  /** Skip blocks whose average alpha falls below this threshold (0-255). */
  alphaThreshold: 40,
  /** Phase 1 pop-in duration (ms). */
  appearMs: 180,
  /** Phase 2 intact hold duration before shatter (ms). */
  holdMs: 150,
  /** Phase 3 particle lifetime range (ms). */
  particleLifeMs: [1000, 1550] as readonly [number, number],
  /** Random per-particle crack delay before flying out (ms). */
  staggerMaxMs: 120,
  /** Downward acceleration (px/s^2). */
  gravity: 540,
  /** Frame-rate-independent exponential air drag coefficient (1/s). */
  drag: 1.9,
  /** Base outward radial launch speed (px/s). */
  spreadSpeed: 230,
  /** Upward launch impulse subtracted from vy on pop bursts (px/s). */
  upwardBias: [70, 145] as readonly [number, number],
  /** Running-track colors for the small extra confetti accent particles. */
  trackConfettiColors: [
    "#FFFFFF",
    "#E60012",
    "#001E62",
    "#FFC400",
  ] as readonly string[],
  /** Extra track-palette confetti particles spawned per burst. */
  extraConfettiCount: [8, 12] as readonly [number, number],
  /** Maximum live pooled particles across all simultaneous bursts. */
  maxParticles: 1500,
  /** Minimum delay between bursts on rapid clicking (ms). */
  throttleMs: 60,
  /** Soft expanding ring triggered at the moment of shatter. */
  enableShockwave: true,
  shockwaveMs: 340,
  shockwaveMaxRadius: 42,
  enabled: true,
} as const;

const FORM_TARGET_SELECTOR =
  'input, textarea, select, option, [contenteditable]:not([contenteditable="false"]), [role="textbox"]';

type BurstStyle = "pop" | "fountain" | "swirl";
type ParticleShape = 0 | 1 | 2; // 0 = square (70%), 1 = strip rect (20%), 2 = circle (10%)

const BURST_STYLES: readonly BurstStyle[] = ["pop", "fountain", "swirl"];

/**
 * Compact typed-array block cache computed ONCE at mount per emoji/sprite.
 * Clicks only read flat numeric indices and never call getImageData.
 */
interface SpriteBlockCache {
  count: number;
  dx: Float32Array;
  dy: Float32Array;
  dirX: Float32Array;
  dirY: Float32Array;
  distNorm: Float32Array;
  r: Uint8Array;
  g: Uint8Array;
  b: Uint8Array;
  cssColors: string[];
}

interface PreparedSprite {
  key: string;
  weight: number;
  canvas: HTMLCanvasElement;
  refWidth: number;
  refHeight: number;
  refBlockSize: number;
  isPixelMatrix: boolean;
  blocks: SpriteBlockCache;
}

interface ActiveSpriteInstance {
  x: number;
  y: number;
  width: number;
  height: number;
  sizeRatio: number;
  tilt: number;
  style: BurstStyle;
  elapsedMs: number;
  appearMs: number;
  holdMs: number;
  sprite: PreparedSprite;
}

interface Shockwave {
  x: number;
  y: number;
  elapsedMs: number;
  durationMs: number;
  maxRadius: number;
}

interface ParticleSlot {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  shape: ParticleShape;
  color: string;
  age: number;
  life: number;
  delay: number;
  gravity: number;
  rot: number;
  vRot: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  swirlAccelX: number;
  swirlAccelY: number;
}

export interface PixelShatterProps {
  /** Verified existing `/public/asics/*` URLs passed from the server to avoid 404s. */
  availableSprites?: readonly string[];
  enabled?: boolean;
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max + 1));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function pickShape(): ParticleShape {
  const roll = Math.random();
  if (roll < 0.7) {
    return 0; // 70% square pixels
  }
  if (roll < 0.9) {
    return 1; // 20% confetti strip rectangles
  }
  return 2; // 10% tiny circles
}

function shouldIgnorePointerDown(event: PointerEvent): boolean {
  if (event.pointerType === "mouse" && event.button !== 0) {
    return true;
  }

  if (event.shiftKey) {
    return true;
  }

  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest(FORM_TARGET_SELECTOR)) {
    return true;
  }

  const selection = window.getSelection();
  if (selection && !selection.isCollapsed && !target?.closest("a, button")) {
    return true;
  }

  return false;
}

function readLayoutViewportSize(): { width: number; height: number } {
  // Exclude scrollbar width so the fixed overlay never triggers horizontal overflow.
  const width =
    document.documentElement.clientWidth ||
    window.visualViewport?.width ||
    1;
  const height =
    document.documentElement.clientHeight ||
    window.visualViewport?.height ||
    1;
  return { width: Math.max(1, Math.round(width)), height: Math.max(1, Math.round(height)) };
}

/**
 * Finds the tight opaque bounding box of a rendered canvas so emojis center
 * optically across macOS, Windows, and Linux emoji font baselines.
 */
function findAlphaBounds(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  minAlpha: number
): { minX: number; minY: number; maxX: number; maxY: number } | null {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 1) {
    const rowOffset = y * width * 4;
    for (let x = 0; x < width; x += 1) {
      const a = data[rowOffset + x * 4 + 3];
      if (a >= minAlpha) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return null;
  }

  return { minX, minY, maxX, maxY };
}

/**
 * Samples a cropped offscreen sprite canvas on a block grid, averaging RGB
 * weighted by alpha and storing the result in flat typed arrays.
 */
function sampleCanvasIntoBlocks(
  croppedCanvas: HTMLCanvasElement,
  refWidth: number,
  refHeight: number,
  blockSize: number
): SpriteBlockCache | null {
  const srcW = croppedCanvas.width;
  const srcH = croppedCanvas.height;
  const srcCtx = croppedCanvas.getContext("2d", { willReadFrequently: true });
  if (!srcCtx || srcW <= 0 || srcH <= 0) {
    return null;
  }

  const pixels = srcCtx.getImageData(0, 0, srcW, srcH).data;
  const cols = Math.max(6, Math.round(refWidth / blockSize));
  const rows = Math.max(6, Math.round(refHeight / blockSize));
  const cellW = srcW / cols;
  const cellH = srcH / rows;
  const threshold = PIXEL_SHATTER_CONFIG.alphaThreshold;

  const dxArr: number[] = [];
  const dyArr: number[] = [];
  const rArr: number[] = [];
  const gArr: number[] = [];
  const bArr: number[] = [];
  const dirXArr: number[] = [];
  const dirYArr: number[] = [];
  const distArr: number[] = [];
  const cssColors: string[] = [];

  const maxDist = Math.hypot(refWidth / 2, refHeight / 2) || 1;

  for (let row = 0; row < rows; row += 1) {
    const yStart = Math.floor(row * cellH);
    const yEnd = Math.max(yStart + 1, Math.min(srcH, Math.ceil((row + 1) * cellH)));

    for (let col = 0; col < cols; col += 1) {
      const xStart = Math.floor(col * cellW);
      const xEnd = Math.max(xStart + 1, Math.min(srcW, Math.ceil((col + 1) * cellW)));

      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let sumA = 0;
      let sampleCount = 0;

      for (let py = yStart; py < yEnd; py += 1) {
        const rowOffset = py * srcW * 4;
        for (let px = xStart; px < xEnd; px += 1) {
          const idx = rowOffset + px * 4;
          const a = pixels[idx + 3];
          sampleCount += 1;
          if (a === 0) {
            continue;
          }
          sumR += pixels[idx] * a;
          sumG += pixels[idx + 1] * a;
          sumB += pixels[idx + 2] * a;
          sumA += a;
        }
      }

      if (sampleCount === 0 || sumA === 0) {
        continue;
      }

      const avgAlpha = sumA / sampleCount;
      if (avgAlpha < threshold) {
        continue;
      }

      const r = Math.min(255, Math.round(sumR / sumA));
      const g = Math.min(255, Math.round(sumG / sumA));
      const b = Math.min(255, Math.round(sumB / sumA));

      const dx = (col + 0.5 - cols / 2) * blockSize;
      const dy = (row + 0.5 - rows / 2) * blockSize;
      const dist = Math.hypot(dx, dy);
      const dirX = dist > 0.001 ? dx / dist : Math.cos(Math.random() * Math.PI * 2);
      const dirY = dist > 0.001 ? dy / dist : Math.sin(Math.random() * Math.PI * 2);

      dxArr.push(dx);
      dyArr.push(dy);
      rArr.push(r);
      gArr.push(g);
      bArr.push(b);
      dirXArr.push(dirX);
      dirYArr.push(dirY);
      distArr.push(Math.min(1, dist / maxDist));
      cssColors.push(`rgb(${r},${g},${b})`);
    }
  }

  const count = dxArr.length;
  if (count === 0) {
    return null;
  }

  return {
    count,
    dx: Float32Array.from(dxArr),
    dy: Float32Array.from(dyArr),
    dirX: Float32Array.from(dirXArr),
    dirY: Float32Array.from(dirYArr),
    distNorm: Float32Array.from(distArr),
    r: Uint8Array.from(rArr),
    g: Uint8Array.from(gArr),
    b: Uint8Array.from(bArr),
    cssColors,
  };
}

function cropSourceToOpticalCanvas(
  source: HTMLCanvasElement,
  minAlpha: number
): HTMLCanvasElement | null {
  const ctx = source.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return null;
  }

  const fullData = ctx.getImageData(0, 0, source.width, source.height).data;
  const bounds = findAlphaBounds(fullData, source.width, source.height, minAlpha);
  if (!bounds) {
    return null;
  }

  const cropW = bounds.maxX - bounds.minX + 1;
  const cropH = bounds.maxY - bounds.minY + 1;

  const cropped = document.createElement("canvas");
  cropped.width = cropW;
  cropped.height = cropH;
  const cropCtx = cropped.getContext("2d");
  if (!cropCtx) {
    return null;
  }
  cropCtx.drawImage(
    source,
    bounds.minX,
    bounds.minY,
    cropW,
    cropH,
    0,
    0,
    cropW,
    cropH
  );

  return cropped;
}

function prepareSpriteFromCanvas(
  key: string,
  weight: number,
  sourceCanvas: HTMLCanvasElement,
  isPixelMatrix: boolean
): PreparedSprite | null {
  const cropped = isPixelMatrix
    ? sourceCanvas
    : cropSourceToOpticalCanvas(sourceCanvas, 20);
  if (!cropped || cropped.width <= 0 || cropped.height <= 0) {
    return null;
  }

  const refMax = PIXEL_SHATTER_CONFIG.referenceDisplaySize;
  const scale = refMax / Math.max(cropped.width, cropped.height);
  const refWidth = Math.max(16, Math.round(cropped.width * scale));
  const refHeight = Math.max(16, Math.round(cropped.height * scale));
  const refBlockSize = PIXEL_SHATTER_CONFIG.sampleBlockSize;

  const blocks = sampleCanvasIntoBlocks(
    cropped,
    refWidth,
    refHeight,
    refBlockSize
  );
  if (!blocks) {
    return null;
  }

  return {
    key,
    weight,
    canvas: cropped,
    refWidth,
    refHeight,
    refBlockSize,
    isPixelMatrix,
    blocks,
  };
}

function prepareEmojiSprite(emoji: string, weight: number): PreparedSprite | null {
  const renderFontSize = Math.round(PIXEL_SHATTER_CONFIG.displaySize[1] * 2);
  const canvasSize = Math.ceil(renderFontSize * 1.45);
  const offscreen = document.createElement("canvas");
  offscreen.width = canvasSize;
  offscreen.height = canvasSize;

  const ctx = offscreen.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return null;
  }

  ctx.clearRect(0, 0, canvasSize, canvasSize);
  ctx.font = `${renderFontSize}px ${EMOJI_FONT_STACK}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Guard against uncombined ZWJ sequences splitting into two side-by-side glyphs.
  if (emoji.includes("\u200d")) {
    const measuredWidth = ctx.measureText(emoji).width;
    if (measuredWidth > renderFontSize * 1.48) {
      return null;
    }
  }

  ctx.fillText(emoji, canvasSize / 2, canvasSize / 2);

  return prepareSpriteFromCanvas(`emoji:${emoji}`, weight, offscreen, false);
}

async function waitForFontsWithTimeout(timeoutMs = 1500): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) {
    return;
  }

  await Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, timeoutMs);
    }),
  ]);
}

async function loadCustomSprites(urls: readonly string[]): Promise<PreparedSprite[]> {
  const settled = await Promise.allSettled(
    urls.map(async (url) => {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      await img.decode();

      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (w <= 0 || h <= 0) {
        return null;
      }

      const offscreen = document.createElement("canvas");
      offscreen.width = w;
      offscreen.height = h;
      const ctx = offscreen.getContext("2d");
      if (!ctx) {
        return null;
      }
      ctx.drawImage(img, 0, 0, w, h);

      return prepareSpriteFromCanvas(
        `custom:${url}`,
        PIXEL_SHATTER_CONFIG.customSpriteWeight,
        offscreen,
        false
      );
    })
  );

  const loaded: PreparedSprite[] = [];
  for (const result of settled) {
    if (result.status === "fulfilled" && result.value) {
      loaded.push(result.value);
    }
  }
  return loaded;
}

function buildEmergencyFallback(): PreparedSprite[] {
  const fallbackCanvas = renderFallbackShoeCanvas(FALLBACK_SHOE_PALETTES[0]);
  const sprite = prepareSpriteFromCanvas(
    "fallback:shoe",
    1,
    fallbackCanvas,
    true
  );
  return sprite ? [sprite] : [];
}

function createParticlePool(capacity: number): ParticleSlot[] {
  return Array.from({ length: capacity }, () => ({
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    size: 3.5,
    shape: 0,
    color: "#ffffff",
    age: 0,
    life: 1,
    delay: 0,
    gravity: 540,
    rot: 0,
    vRot: 0,
    swayAmp: 0,
    swayFreq: 0,
    swayPhase: 0,
    swirlAccelX: 0,
    swirlAccelY: 0,
  }));
}

/**
 * Full-viewport fixed canvas overlay that draws one running-themed emoji (or
 * optional custom `/public/asics/` sprite) from a weighted shuffle bag on each
 * click, holds briefly, then shatters it into cached, true-color pixel confetti.
 */
export function PixelShatter({
  availableSprites = [],
  enabled = PIXEL_SHATTER_CONFIG.enabled,
}: PixelShatterProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spritesKey = availableSprites.join("|");

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let disposed = false;
    let viewportWidth = 1;
    let viewportHeight = 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      const size = readLayoutViewportSize();
      viewportWidth = size.width;
      viewportHeight = size.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Size only the backing buffer; CSS `fixed inset-0 w-full h-full` owns layout size.
      canvas.width = Math.max(1, Math.round(viewportWidth * dpr));
      canvas.height = Math.max(1, Math.round(viewportHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.visualViewport?.addEventListener("resize", resizeCanvas, {
      passive: true,
    });

    let shuffleBag: ShuffleBag<PreparedSprite> | null = null;
    let lastBurstStyle: BurstStyle | null = null;

    const rebuildBag = (items: PreparedSprite[]) => {
      const weighted: WeightedItem<PreparedSprite>[] = items.map((sprite) => ({
        key: sprite.key,
        value: sprite,
        weight: sprite.weight,
      }));
      shuffleBag = new ShuffleBag(weighted);
    };

    // Wait for fonts before rasterizing emojis so the first click is never blank.
    const initSprites = async () => {
      await waitForFontsWithTimeout(1500);
      if (disposed) {
        return;
      }

      const preparedEmojis: PreparedSprite[] = [];
      for (const entry of SHATTER_EMOJI_POOL) {
        const sprite = prepareEmojiSprite(entry.emoji, entry.weight ?? 1);
        if (sprite) {
          preparedEmojis.push(sprite);
        }
      }

      let combined: PreparedSprite[] =
        preparedEmojis.length > 0 ? preparedEmojis : buildEmergencyFallback();
      rebuildBag(combined);

      const customUrls = spritesKey ? spritesKey.split("|") : [];
      if (customUrls.length > 0) {
        const customSprites = await loadCustomSprites(customUrls);
        if (!disposed && customSprites.length > 0) {
          combined = [...combined, ...customSprites];
          rebuildBag(combined);
        }
      }
    };

    void initSprites();

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = mediaQuery.matches;

    const poolCapacity = PIXEL_SHATTER_CONFIG.maxParticles;
    const pool = createParticlePool(poolCapacity);
    let poolCursor = 0;
    let activeParticleCount = 0;

    const activeSprites: ActiveSpriteInstance[] = [];
    const shockwaves: Shockwave[] = [];

    let rafId: number | null = null;
    let lastFrameTime = 0;
    let lastClickTime = 0;

    const clearAll = () => {
      activeSprites.length = 0;
      shockwaves.length = 0;
      if (activeParticleCount > 0) {
        for (let i = 0; i < poolCapacity; i += 1) {
          pool[i].active = false;
        }
        activeParticleCount = 0;
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, viewportWidth, viewportHeight);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (event.matches) {
        clearAll();
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const allocateSlot = (): ParticleSlot => {
      const slot = pool[poolCursor];
      poolCursor = (poolCursor + 1) % poolCapacity;
      if (!slot.active) {
        slot.active = true;
        activeParticleCount += 1;
      }
      return slot;
    };

    const pickBurstStyle = (): BurstStyle => {
      const candidates = BURST_STYLES.filter((style) => style !== lastBurstStyle);
      const next =
        candidates[Math.floor(Math.random() * candidates.length)] ?? "pop";
      lastBurstStyle = next;
      return next;
    };

    const shatterSprite = (instance: ActiveSpriteInstance) => {
      const { sprite, style, sizeRatio, tilt } = instance;
      const { blocks } = sprite;
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);

      const [minLifeMs, maxLifeMs] = PIXEL_SHATTER_CONFIG.particleLifeMs;
      const spreadScale = randomBetween(0.82, 1.22);
      const lifeScale = randomBetween(0.85, 1.18);
      const gravityScale =
        style === "fountain"
          ? randomBetween(1.12, 1.32)
          : randomBetween(0.84, 1.18);
      const clickGravity = PIXEL_SHATTER_CONFIG.gravity * gravityScale;
      const swirlSign = Math.random() < 0.5 ? -1 : 1;

      const blockDrawSize = sprite.refBlockSize * sizeRatio;
      const [minUp, maxUp] = PIXEL_SHATTER_CONFIG.upwardBias;

      // Copy pre-cached typed-array blocks straight into the ring pool.
      for (let i = 0; i < blocks.count; i += 1) {
        const slot = allocateSlot();

        const ox = blocks.dx[i] * sizeRatio;
        const oy = blocks.dy[i] * sizeRatio;
        const rx = ox * cosTilt - oy * sinTilt;
        const ry = ox * sinTilt + oy * cosTilt;

        const dirX = blocks.dirX[i] * cosTilt - blocks.dirY[i] * sinTilt;
        const dirY = blocks.dirX[i] * sinTilt + blocks.dirY[i] * cosTilt;
        const distNorm = blocks.distNorm[i];

        const baseSpeed =
          PIXEL_SHATTER_CONFIG.spreadSpeed *
            spreadScale *
            (0.45 + 0.85 * distNorm) +
          randomBetween(-42, 52);

        let vx = 0;
        let vy = 0;
        let swirlAccelX = 0;
        let swirlAccelY = 0;

        if (style === "fountain") {
          vx = dirX * baseSpeed * 0.58 + randomBetween(-55, 55);
          vy =
            dirY * baseSpeed * 0.45 -
            randomBetween(260, 390) +
            randomBetween(-45, 45);
        } else if (style === "swirl") {
          const tanX = -dirY * swirlSign;
          const tanY = dirX * swirlSign;
          const tangentialSpeed = randomBetween(165, 255) * spreadScale;
          vx = dirX * baseSpeed * 0.72 + tanX * tangentialSpeed;
          vy =
            dirY * baseSpeed * 0.72 +
            tanY * tangentialSpeed -
            randomBetween(60, 115);
          swirlAccelX = tanX * 95;
          swirlAccelY = tanY * 95;
        } else {
          vx = dirX * baseSpeed + randomBetween(-48, 48);
          vy =
            dirY * baseSpeed +
            randomBetween(-40, 40) -
            randomBetween(minUp, maxUp);
        }

        const shouldSpin = Math.random() < 0.65;

        slot.x = instance.x + rx;
        slot.y = instance.y + ry;
        slot.vx = vx;
        slot.vy = vy;
        slot.size = blockDrawSize;
        slot.shape = pickShape();
        slot.color = blocks.cssColors[i];
        slot.age = 0;
        slot.life = (randomBetween(minLifeMs, maxLifeMs) * lifeScale) / 1000;
        slot.delay = randomBetween(0, PIXEL_SHATTER_CONFIG.staggerMaxMs) / 1000;
        slot.gravity = clickGravity;
        slot.rot = tilt;
        slot.vRot = shouldSpin
          ? randomBetween(-9.5, 9.5)
          : randomBetween(-0.4, 0.4);
        slot.swayAmp = randomBetween(-28, 28);
        slot.swayFreq = randomBetween(3.5, 6.5);
        slot.swayPhase = Math.random() * Math.PI * 2;
        slot.swirlAccelX = swirlAccelX;
        slot.swirlAccelY = swirlAccelY;
      }

      // Add 8-12 running-track confetti accent pieces while keeping sampled pixels dominant.
      const extraCount = randomInt(
        PIXEL_SHATTER_CONFIG.extraConfettiCount[0],
        PIXEL_SHATTER_CONFIG.extraConfettiCount[1]
      );
      const colors = PIXEL_SHATTER_CONFIG.trackConfettiColors;
      for (let i = 0; i < extraCount; i += 1) {
        const slot = allocateSlot();
        const angle = Math.random() * Math.PI * 2;
        const speed = randomBetween(170, 320) * spreadScale;
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        slot.x = instance.x + dx * randomBetween(4, 18);
        slot.y = instance.y + dy * randomBetween(4, 18);
        slot.vx = style === "fountain" ? dx * speed * 0.65 : dx * speed;
        slot.vy =
          style === "fountain"
            ? dy * speed * 0.4 - randomBetween(280, 410)
            : dy * speed - randomBetween(85, 160);
        slot.size = randomBetween(4, 6);
        slot.shape = Math.random() < 0.65 ? 1 : 2;
        slot.color = colors[Math.floor(Math.random() * colors.length)] ?? "#FFFFFF";
        slot.age = 0;
        slot.life = (randomBetween(minLifeMs, maxLifeMs) * lifeScale) / 1000;
        slot.delay = randomBetween(0, 60) / 1000;
        slot.gravity = clickGravity * 0.9;
        slot.rot = randomBetween(0, Math.PI * 2);
        slot.vRot = randomBetween(-11, 11);
        slot.swayAmp = randomBetween(-36, 36);
        slot.swayFreq = randomBetween(4, 7.5);
        slot.swayPhase = Math.random() * Math.PI * 2;
        slot.swirlAccelX = style === "swirl" ? -dy * swirlSign * 110 : 0;
        slot.swirlAccelY = style === "swirl" ? dx * swirlSign * 110 : 0;
      }

      if (PIXEL_SHATTER_CONFIG.enableShockwave) {
        shockwaves.push({
          x: instance.x,
          y: instance.y,
          elapsedMs: 0,
          durationMs: PIXEL_SHATTER_CONFIG.shockwaveMs,
          maxRadius: PIXEL_SHATTER_CONFIG.shockwaveMaxRadius,
        });
      }
    };

    const renderFrame = (timestamp: number) => {
      const rawDt =
        lastFrameTime > 0 ? (timestamp - lastFrameTime) / 1000 : 1 / 60;
      lastFrameTime = timestamp;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);
      const dtMs = dt * 1000;

      ctx.clearRect(0, 0, viewportWidth, viewportHeight);
      ctx.imageSmoothingEnabled = false;

      const isDark = document.documentElement.classList.contains("dark");
      const ringBaseRgb = isDark ? "245,245,245" : "17,17,17";

      // Phase 1 (Appear) & Phase 2 (Hold) -> trigger Phase 3 (Shatter).
      for (let i = activeSprites.length - 1; i >= 0; i -= 1) {
        const instance = activeSprites[i];
        instance.elapsedMs += dtMs;

        if (instance.elapsedMs >= instance.appearMs + instance.holdMs) {
          shatterSprite(instance);
          activeSprites.splice(i, 1);
          continue;
        }

        let scaleX = 1;
        let scaleY = 1;
        let alpha = 1;
        let shakeX = 0;
        let shakeY = 0;

        if (instance.elapsedMs < instance.appearMs) {
          const p = instance.elapsedMs / instance.appearMs;
          const s =
            p < 0.65
              ? 0.3 + 0.8 * easeOutCubic(p / 0.65)
              : 1.1 - 0.1 * easeInOutQuad((p - 0.65) / 0.35);
          scaleX = s;
          scaleY = s;
          alpha = Math.min(1, p / 0.55);
        } else {
          const holdP =
            (instance.elapsedMs - instance.appearMs) / instance.holdMs;
          if (holdP > 0.3) {
            const ramp = (holdP - 0.3) / 0.7;
            const shakeAmt = 1.4 * ramp;
            shakeX = Math.sin(holdP * 38) * shakeAmt;
            shakeY = Math.cos(holdP * 44) * shakeAmt;
            const squash = 0.05 * Math.sin(ramp * Math.PI);
            scaleX = 1 + squash;
            scaleY = 1 - squash;
          }
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.imageSmoothingEnabled = false;
        ctx.translate(instance.x + shakeX, instance.y + shakeY);
        ctx.rotate(instance.tilt);
        ctx.scale(scaleX, scaleY);
        ctx.drawImage(
          instance.sprite.canvas,
          -instance.width / 2,
          -instance.height / 2,
          instance.width,
          instance.height
        );
        ctx.restore();
      }

      // Shockwave rings
      for (let i = shockwaves.length - 1; i >= 0; i -= 1) {
        const wave = shockwaves[i];
        wave.elapsedMs += dtMs;
        if (wave.elapsedMs >= wave.durationMs) {
          shockwaves.splice(i, 1);
          continue;
        }

        const p = wave.elapsedMs / wave.durationMs;
        const radius = wave.maxRadius * easeOutCubic(p);
        const alpha = 0.42 * (1 - p) * (1 - p);

        ctx.save();
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ringBaseRgb},${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, 1.5 * (1 - p * 0.65));
        ctx.stroke();
        ctx.restore();
      }

      // Phase 3: Pooled pixel & confetti particles
      if (activeParticleCount > 0) {
        const dragFactor = Math.exp(-PIXEL_SHATTER_CONFIG.drag * dt);

        for (let i = 0; i < poolCapacity; i += 1) {
          const p = pool[i];
          if (!p.active) {
            continue;
          }

          let alpha = 1;
          let drawSize = p.size;

          if (p.delay > 0) {
            p.delay -= dt;
          } else {
            p.age += dt;
            if (p.age >= p.life) {
              p.active = false;
              activeParticleCount -= 1;
              continue;
            }

            const u = p.age / p.life;

            p.vx *= dragFactor;
            p.vy *= dragFactor;

            if (u < 0.45 && (p.swirlAccelX !== 0 || p.swirlAccelY !== 0)) {
              const swirlFade = 1 - u / 0.45;
              p.vx += p.swirlAccelX * swirlFade * dt;
              p.vy += p.swirlAccelY * swirlFade * dt;
            }

            p.vy += p.gravity * dt;

            const swayVel =
              Math.sin(p.age * p.swayFreq + p.swayPhase) * p.swayAmp;
            p.x += (p.vx + swayVel) * dt;
            p.y += p.vy * dt;
            p.rot += p.vRot * dt;

            if (u > 0.55) {
              const f = (u - 0.55) / 0.45;
              alpha = 1 - f * f;
            }
            if (u > 0.65) {
              const s = (u - 0.65) / 0.35;
              drawSize = p.size * (1 - 0.38 * s);
            }
          }

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;

          if (p.shape === 0) {
            const half = drawSize / 2;
            ctx.fillRect(-half, -half, drawSize, drawSize);
          } else if (p.shape === 1) {
            const stripW = drawSize * 1.7;
            const stripH = drawSize * 0.64;
            ctx.fillRect(-stripW / 2, -stripH / 2, stripW, stripH);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, drawSize * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      }

      if (
        activeSprites.length > 0 ||
        shockwaves.length > 0 ||
        activeParticleCount > 0
      ) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
        lastFrameTime = 0;
        ctx.clearRect(0, 0, viewportWidth, viewportHeight);
      }
    };

    const ensureLoopRunning = () => {
      if (rafId === null) {
        lastFrameTime = 0;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        prefersReducedMotion ||
        !shuffleBag ||
        shouldIgnorePointerDown(event)
      ) {
        return;
      }

      const now = performance.now();
      if (now - lastClickTime < PIXEL_SHATTER_CONFIG.throttleMs) {
        return;
      }
      lastClickTime = now;

      const sprite = shuffleBag.next();
      if (!sprite) {
        return;
      }

      const displaySize = randomBetween(
        PIXEL_SHATTER_CONFIG.displaySize[0],
        PIXEL_SHATTER_CONFIG.displaySize[1]
      );
      const sizeRatio = displaySize / PIXEL_SHATTER_CONFIG.referenceDisplaySize;

      activeSprites.push({
        x: event.clientX,
        y: event.clientY,
        width: sprite.refWidth * sizeRatio,
        height: sprite.refHeight * sizeRatio,
        sizeRatio,
        tilt: randomBetween(-15, 15) * (Math.PI / 180),
        style: pickBurstStyle(),
        elapsedMs: 0,
        appearMs: PIXEL_SHATTER_CONFIG.appearMs,
        holdMs: PIXEL_SHATTER_CONFIG.holdMs,
        sprite,
      });

      ensureLoopRunning();
    };

    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });

    return () => {
      disposed = true;
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", resizeCanvas);
      window.visualViewport?.removeEventListener("resize", resizeCanvas);
      mediaQuery.removeEventListener("change", handleMotionChange);
      clearAll();
    };
  }, [spritesKey, enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
}

export default PixelShatter;
