/** Red, green and blue from 0 to 255, alpha from 0 to 1. */
export interface Color {
  readonly red: number;
  readonly green: number;
  readonly blue: number;
  readonly alpha: number;
}

/** Reads `#0af`, `#00aaff` and both with transparency. Anything else is `undefined`. */
export function parseHex(hex: string): Color | undefined {
  const digits = /^#?([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.exec(
    hex.trim(),
  )?.[1];
  if (!digits) return undefined;
  const long =
    digits.length <= 4
      ? digits.replace(/./g, (digit) => digit + digit)
      : digits;
  const [red, green, blue, alpha = 255] = (long.match(/../g) ?? []).map(
    (pair) => parseInt(pair, 16),
  );
  return { red, green, blue, alpha: alpha / 255 };
}

export function toHex({ red, green, blue, alpha }: Color): string {
  const channels = [red, green, blue];
  if (alpha < 1) channels.push(alpha * 255);
  return `#${channels
    .map((channel) => Math.min(Math.max(Math.round(channel), 0), 255))
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`;
}

/**
 * Blends two colors, to make a hover or border color from a brand color.
 *
 * @param share How much of the second color, from 0 to 1
 */
export function mix(one: string, other: string, share: number): string {
  const first = read(one);
  const second = read(other);
  const blend = (channel: keyof Color) =>
    first[channel] + (second[channel] - first[channel]) * share;
  return toHex({
    red: blend('red'),
    green: blend('green'),
    blue: blend('blue'),
    alpha: blend('alpha'),
  });
}

/** For code that has a color from the configuration and can't go on without one. */
export function read(hex: string): Color {
  const color = parseHex(hex);
  if (!color) throw new Error(`"${hex}" isn't a color like #00aaff`);
  return color;
}
