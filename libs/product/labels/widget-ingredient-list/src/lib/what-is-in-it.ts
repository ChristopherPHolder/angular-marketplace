import { Avoided } from './ingredient-list-options';

/** A piece of the text, and what people avoid that it stands for. */
export interface Piece {
  readonly text: string;
  readonly avoided?: string;
}

/**
 * Cuts a text where it says something people avoid: `Oats, butter (milk)`. Only
 * whole words count, so there is no nut in a coconut, but two are still nuts.
 */
export function piecesOf(
  text: string,
  avoided: readonly Avoided[],
): readonly Piece[] {
  const names = new Map(
    avoided.flatMap(({ name, words }) =>
      [name, ...words]
        .filter(Boolean)
        .map((word) => [word.toLowerCase(), name] as const),
    ),
  );
  if (!names.size) return [{ text }];
  // The longest first: `peanut butter` before `butter`.
  const words = [...names.keys()]
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const found = new RegExp(
    `(?<![\\p{L}\\d])((?:${words.join('|')})(?:e?s)?)(?![\\p{L}\\d])`,
    'giu',
  );
  const nameOf = (word: string) =>
    names.get(word) ??
    names.get(word.replace(/s$/, '')) ??
    names.get(word.replace(/es$/, ''));
  return text
    .split(found)
    .map((piece, index) =>
      index % 2
        ? { text: piece, avoided: nameOf(piece.toLowerCase()) }
        : { text: piece },
    )
    .filter((piece) => piece.text);
}

/** Every one once, in the order of the text. */
export const avoidedIn = (pieces: readonly Piece[]): readonly string[] => [
  ...new Set(pieces.flatMap((piece) => piece.avoided ?? [])),
];
