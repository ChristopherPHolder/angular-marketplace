/** A picture in 64 characters of `0` and `1`. Alike pictures have alike ones. */
export type Fingerprint = string;

/** What a picture is drawn as before anybody compares it. */
export const FINGERPRINT_WIDTH = 9;
export const FINGERPRINT_HEIGHT = 8;

/**
 * Tells for every pixel whether the one to its right is brighter. That stays the
 * same when somebody makes a picture smaller, darker or saves it again.
 *
 * @param pixels red, green, blue and alpha of 9 × 8 pixels, as a canvas has them
 */
export function fingerprintOf(pixels: ArrayLike<number>): Fingerprint {
  const lightAt = (x: number, y: number) => {
    const at = (y * FINGERPRINT_WIDTH + x) * 4;
    return pixels[at] * 0.299 + pixels[at + 1] * 0.587 + pixels[at + 2] * 0.114;
  };
  let print = '';
  for (let y = 0; y < FINGERPRINT_HEIGHT; y++) {
    for (let x = 0; x < FINGERPRINT_WIDTH - 1; x++) {
      print += lightAt(x + 1, y) > lightAt(x, y) ? '1' : '0';
    }
  }
  return print;
}

/** Two pictures without anything in common still share half by chance. */
const BY_CHANCE = 0.5;

/** From 0, nothing in common, to 1. */
export function pictureLikeness(one: Fingerprint, other: Fingerprint): number {
  const { length } = one;
  if (!length || length !== other.length) return 0;
  // One color everywhere says nothing about what is on it.
  if (!/1/.test(one) || !/1/.test(other)) return 0;
  const same = [...one].filter((bit, index) => bit === other[index]).length;
  return Math.max(0, (same / length - BY_CHANCE) / (1 - BY_CHANCE));
}
