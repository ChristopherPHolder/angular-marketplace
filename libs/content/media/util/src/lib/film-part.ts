/** The part of a film that people get to see, in seconds. */
export interface FilmPart {
  readonly from: number;
  readonly to: number;
}

/** Less than this is a picture, not a film. */
export const SHORTEST_PART = 1;

/** Players count in tenths, and nobody hears or sees less. */
const tenths = (seconds: number) => Math.round(seconds * 10) / 10;

/** What somebody pulled at, made possible: inside of the film, and never too short. */
export function fitPart(
  { from, to }: FilmPart,
  length: number,
  moved: 'from' | 'to' = 'from',
): FilmPart {
  const shortest = Math.min(SHORTEST_PART, length);
  if (moved === 'from') {
    const end = tenths(Math.min(length, Math.max(shortest, to)));
    return {
      from: tenths(Math.min(end - shortest, Math.max(0, from))),
      to: end,
    };
  }
  const start = tenths(Math.max(0, Math.min(length - shortest, from)));
  return {
    from: start,
    to: tenths(Math.max(start + shortest, Math.min(length, to))),
  };
}

/** Moments spread over a film, each in the middle of the piece it stands for. */
export const momentsOf = (length: number, count: number): readonly number[] =>
  Array.from({ length: count }, (_, index) =>
    tenths(((index + 0.5) * length) / count),
  );
