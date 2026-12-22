/** Open at one end when only the other one counts: from 160 cm. */
export interface Range {
  readonly from?: number;
  readonly to?: number;
}

/** What a listing says, also when it is only one number. */
export function rangeIn(value: unknown): Range | undefined {
  if (typeof value === 'number') return { from: value, to: value };
  const { from, to } = Object(value) as Record<string, unknown>;
  const range = {
    ...(typeof from === 'number' ? { from } : {}),
    ...(typeof to === 'number' ? { to } : {}),
  };
  return Object.keys(range).length ? range : undefined;
}

export const isWithin = (value: number, { from, to }: Range) =>
  value >= (from ?? -Infinity) && value <= (to ?? Infinity);

/** Where the scale starts and ends: as asked, or a quarter beyond the range. */
export function scaleAround(
  range: Range,
  asked: { readonly from: number; readonly to: number },
): Required<Range> {
  if (asked.to > asked.from) return asked;
  const { from = range.to ?? 0, to = range.from ?? 0 } = range;
  const room = (to - from) / 4 || Math.abs(to) / 4 || 1;
  // What starts at none or more never needs less than none.
  const start = from >= 0 ? Math.max(0, from - room) : from - room;
  return { from: start, to: to + room };
}

export type Fit = 'best' | 'fits' | 'below' | 'above';

export function fitOf(value: number, suits: Range, best?: Range): Fit {
  if (value < (suits.from ?? -Infinity)) return 'below';
  if (value > (suits.to ?? Infinity)) return 'above';
  return best && isWithin(value, best) ? 'best' : 'fits';
}
