/**
 /**
 * Everyday / trending emoji pool for the Pixel Shatter click effect.
 * Weights bias the shuffle bag: higher weight = appears more often per cycle.
 * Edit freely. Custom sprites in `/public/asics/` are still appended at runtime.
 */
export interface WeightedEmojiEntry {
  emoji: string;
  weight?: number;
}

export const EMOJI_FONT_STACK =
  '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

export const SHATTER_EMOJI_POOL: readonly WeightedEmojiEntry[] = [
  // Most-used everyday staples (weighted up)
  { emoji: "😂", weight: 2 },
  { emoji: "❤️", weight: 2 },
  { emoji: "🔥", weight: 2 },
  { emoji: "👍", weight: 2 },
  { emoji: "✨", weight: 2 },
  { emoji: "🎉", weight: 2 },

  // Faces
  { emoji: "🤣" },
  { emoji: "😊" },
  { emoji: "😍" },
  { emoji: "🥰" },
  { emoji: "😘" },
  { emoji: "😎" },
  { emoji: "🤩" },
  { emoji: "😭" },
  { emoji: "🥺" },
  { emoji: "😅" },
  { emoji: "😁" },
  { emoji: "😉" },
  { emoji: "🤔" },
  { emoji: "😤" },
  { emoji: "🤯" },
  { emoji: "🥳" },
  { emoji: "🤗" },
  { emoji: "🙃" },
  { emoji: "😏" },
  { emoji: "😜" },
  { emoji: "😴" },
  { emoji: "💀" },
  { emoji: "🙈" },

  // Hands & reactions
  { emoji: "🙏" },
  { emoji: "👏" },
  { emoji: "🙌" },
  { emoji: "💪" },
  { emoji: "🤝" },
  { emoji: "🤞" },
  { emoji: "✌️" },
  { emoji: "👀" },

  // Hearts & symbols
  { emoji: "💕" },
  { emoji: "💖" },
  { emoji: "💯" },
  { emoji: "⭐" },
  { emoji: "⚡" },
  { emoji: "💥" },
  { emoji: "🎊" },

  // Fun objects & nature
  { emoji: "🚀" },
  { emoji: "🏆" },
  { emoji: "🎯" },
  { emoji: "💡" },
  { emoji: "👑" },
  { emoji: "💎" },
  { emoji: "🎁" },
  { emoji: "🎶" },
  { emoji: "☕" },
  { emoji: "🍕" },
  { emoji: "🌈" },
  { emoji: "☀️" },
  { emoji: "🌹" },

  // Optional ASICS nod: delete this line if you don't want it
  { emoji: "👟", weight: 2 },
] as const;

export interface WeightedItem<T> {
  key: string;
  value: T;
  weight: number;
}

/**
 * Weighted Fisher-Yates shuffle bag that guarantees consecutive draws never
 * repeat the same key, both inside a bag and across reshuffle boundaries.
 */
export class ShuffleBag<T> {
  private readonly items: WeightedItem<T>[];
  private bag: WeightedItem<T>[] = [];
  private cursor = 0;
  private lastKey: string | null = null;

  constructor(items: WeightedItem<T>[]) {
    this.items = items.filter((item) => item.weight > 0);
    if (this.items.length > 0) {
      this.refill();
    }
  }

  private refill(): void {
    const expanded: WeightedItem<T>[] = [];
    for (const item of this.items) {
      const copies = Math.max(1, Math.round(item.weight));
      for (let i = 0; i < copies; i += 1) {
        expanded.push(item);
      }
    }

    // Fisher-Yates shuffle
    for (let i = expanded.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = expanded[i];
      expanded[i] = expanded[j];
      expanded[j] = tmp;
    }

    const hasMultipleKeys = new Set(this.items.map((item) => item.key)).size > 1;
    if (hasMultipleKeys) {
      // Avoid boundary repeat against previous bag's final item.
      if (this.lastKey !== null && expanded[0]?.key === this.lastKey) {
        const swapIndex = expanded.findIndex(
          (entry) => entry.key !== this.lastKey
        );
        if (swapIndex > 0) {
          const tmp = expanded[0];
          expanded[0] = expanded[swapIndex];
          expanded[swapIndex] = tmp;
        }
      }

      // Break any adjacent duplicate keys produced by weighted copies.
      for (let i = 1; i < expanded.length; i += 1) {
        if (expanded[i].key === expanded[i - 1].key) {
          let swapIndex = expanded.findIndex(
            (entry, idx) =>
              idx > i &&
              entry.key !== expanded[i - 1].key &&
              (i + 1 >= expanded.length || entry.key !== expanded[i + 1].key)
          );
          if (swapIndex === -1) {
            swapIndex = expanded.findIndex(
              (entry, idx) =>
                idx < i - 1 &&
                entry.key !== expanded[i - 1].key &&
                (idx === 0 || expanded[idx - 1].key !== expanded[i].key) &&
                expanded[idx + 1].key !== expanded[i].key &&
                (idx !== 0 || this.lastKey === null || expanded[i].key !== this.lastKey)
            );
          }
          if (swapIndex !== -1) {
            const tmp = expanded[i];
            expanded[i] = expanded[swapIndex];
            expanded[swapIndex] = tmp;
          }
        }
      }
    }

    this.bag = expanded;
    this.cursor = 0;
  }

  next(): T | null {
    if (this.items.length === 0) {
      return null;
    }

    if (this.cursor >= this.bag.length) {
      this.refill();
    }

    // Extra runtime safety guard if an earlier swap could not resolve a tail duplicate.
    const pickIndex = this.cursor;
    if (
      this.lastKey !== null &&
      this.bag[pickIndex]?.key === this.lastKey
    ) {
      for (let i = pickIndex + 1; i < this.bag.length; i += 1) {
        if (this.bag[i].key !== this.lastKey) {
          const tmp = this.bag[pickIndex];
          this.bag[pickIndex] = this.bag[i];
          this.bag[i] = tmp;
          break;
        }
      }
    }

    const picked = this.bag[pickIndex];
    this.cursor += 1;
    this.lastKey = picked.key;
    return picked.value;
  }
}

/**
 * 32x20 side-profile retro running sneaker fallback matrix used only if all
 * emoji glyphs and custom sprites fail to render in a font-less environment.
 */
export const FALLBACK_SHOE_MATRIX: readonly string[] = [
  "................................",
  "................................",
  "....NNNNNN......................",
  "...NWWWWWNN....LL...............",
  "...NWWGGGGNN..LLYL..............",
  "...NWGGGGWWNNNNLWLL.............",
  "..NRWGGGGGWWWWWWLLYL............",
  "..NRWWGGGGGGWWWWWLLWW...........",
  "..NRRWWGGGGGGWWWWWWLLW..........",
  "..NRRRWWGGNNNGGGWWWWWWWWW.......",
  "..NRRRWWNNRRNNNGGGGGWWWWWW......",
  "..NYYRRWWRRNNNRRGGGGGWWWWWWW....",
  "..NRRRRWWNNNNNNNNNRRRGGWWWWWW...",
  "..NNRRRWWWWNNNNWWWRRRWWWWWWWWW..",
  "..MMMMMMMMMNNWWWWWWMMMMMMMMMM...",
  "..MMMMRMMMSSSMMMMMMMMMMMMMMMMM..",
  "..MMMMMMMMMMSSSMMMMMMMMMMMMMMMM.",
  "...OOOOOOOOOMMMOOOOOOOOOOOOOOOO.",
  "....OOOO.OO..OO..OO.OO.OOO.OO...",
  "................................",
] as const;

export type ShoeColorPalette = Record<string, string>;

export const FALLBACK_SHOE_PALETTES: readonly ShoeColorPalette[] = [
  {
    W: "#F5F5F5",
    G: "#D4D8DF",
    N: "#001E62",
    R: "#E60012",
    Y: "#FFC400",
    L: "#FFFFFF",
    M: "#ECEAE3",
    S: "#C8CDD6",
    O: "#23262C",
  },
] as const;

export function renderFallbackShoeCanvas(
  palette: ShoeColorPalette,
  matrix: readonly string[] = FALLBACK_SHOE_MATRIX
): HTMLCanvasElement {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 32;
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return canvas;
  }

  for (let row = 0; row < rows; row += 1) {
    const line = matrix[row];
    for (let col = 0; col < line.length; col += 1) {
      const key = line[col];
      if (key === ".") {
        continue;
      }
      const color = palette[key];
      if (!color) {
        continue;
      }
      ctx.fillStyle = color;
      ctx.fillRect(col, row, 1, 1);
    }
  }

  return canvas;
}
