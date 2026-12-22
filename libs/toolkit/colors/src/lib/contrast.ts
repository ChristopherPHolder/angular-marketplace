import { mix, read } from './color';

/** What WCAG 2.2 AA asks for: 3 for large text, icons and borders. */
export const READABLE_CONTRAST = { text: 4.5, largeText: 3 } as const;

/** From 1 for the same color to 21 for black on white. Ignores transparency. */
export function contrastRatio(one: string, other: string): number {
  const [dark, light] = [luminanceOf(one), luminanceOf(other)].sort(
    (a, b) => a - b,
  );
  return (light + 0.05) / (dark + 0.05);
}

/** The candidate that reads best on a background. White or black without any. */
export function readableTextOn(
  background: string,
  candidates: readonly string[] = ['#ffffff', '#000000'],
): string {
  return candidates.reduce((best, candidate) =>
    contrastRatio(candidate, background) > contrastRatio(best, background)
      ? candidate
      : best,
  );
}

/**
 * The same color, made darker or lighter until it can be read. For brand colors
 * that work in a logo but not as text.
 */
export function makeReadable(
  color: string,
  background: string,
  contrast: number = READABLE_CONTRAST.text,
): string {
  const end = readableTextOn(background);
  for (let share = 0; share < 1; share += 0.05) {
    const candidate = mix(color, end, share);
    if (contrastRatio(candidate, background) >= contrast) return candidate;
  }
  return end;
}

/** How bright a color looks, as WCAG defines it. */
function luminanceOf(hex: string): number {
  const { red, green, blue } = read(hex);
  const [r, g, b] = [red, green, blue].map((channel) => {
    const share = channel / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
