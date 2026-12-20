import { existsSync, readdirSync } from "fs";
import { join } from "path";

const ALLOWED_SPRITE_EXTENSIONS = /\.(png|svg|webp)$/i;

/**
 * Checks `/public/asics/` at build/request time on the server so missing files
 * never trigger runtime 404 console errors, and any dropped colorway loads automatically.
 */
export function resolveAvailableSprites(): string[] {
  const spritesDir = join(process.cwd(), "public", "asics");
  if (!existsSync(spritesDir)) {
    return [];
  }

  return readdirSync(spritesDir)
    .filter((fileName) => ALLOWED_SPRITE_EXTENSIONS.test(fileName))
    .sort()
    .map((fileName) => `/asics/${fileName}`);
}
