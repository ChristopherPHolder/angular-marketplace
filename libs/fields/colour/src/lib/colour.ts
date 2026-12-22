import { parseHex, toHex } from '@marketplace/toolkit/colors';

/**
 * The colours of the things themselves, by the names people know. These aren't
 * colours of the design, so they are the same in every theme.
 */
const KNOWN: Readonly<Record<string, string>> = {
  Black: '#1a1a1a',
  White: '#ffffff',
  Grey: '#8a8a8a',
  Silver: '#c4c8cc',
  Brown: '#7a4a2a',
  Beige: '#dcc9a6',
  Red: '#d02b2b',
  Burgundy: '#6e1530',
  Orange: '#ee7b1c',
  Yellow: '#f5cc27',
  Gold: '#c79a3a',
  Green: '#2f8f46',
  Olive: '#6f7331',
  Turquoise: '#28b0a5',
  Blue: '#2765cf',
  Navy: '#1c2b52',
  Purple: '#74419f',
  Pink: '#ec7fac',
};

export const COLOUR_NAMES: readonly string[] = Object.keys(KNOWN);

/** One or more: names such as `Navy`, or codes such as `#1c2b52`. */
export function readColour(value: unknown): readonly string[] | undefined {
  const colours = (Array.isArray(value) ? value : [value]).flatMap(
    (one) => textIn(one) ?? [],
  );
  return colours.length ? [...new Set(colours)] : undefined;
}

/** What to paint, or nothing for a name like "Midnight dream". */
export function codeOf(colour: string): string | undefined {
  const known = COLOUR_NAMES.find(
    (name) => name.toLowerCase() === colour.toLowerCase(),
  );
  if (known) return KNOWN[known];
  const color = parseHex(colour);
  return colour.startsWith('#') && color ? toHex(color) : undefined;
}

/** The name for a code people picked, if it has one. */
export function nameOf(code: string): string {
  return COLOUR_NAMES.find((name) => KNOWN[name] === code) ?? code;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
