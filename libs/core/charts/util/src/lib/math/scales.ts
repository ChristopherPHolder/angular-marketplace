export type Scale = (value: number) => number;
export type Range = readonly [number, number];

/** Turns a value into a place on the canvas. */
export function linearScale([low, high]: Range, [start, end]: Range): Scale {
  const span = high - low || 1;
  return (value) => start + ((value - low) / span) * (end - start);
}

export interface Bands {
  readonly step: number;
  readonly width: number;
  readonly start: (index: number) => number;
  readonly center: (index: number) => number;
}

/** Splits a length into equal places, with air between them. */
export function bandScale(
  count: number,
  [start, end]: Range,
  air = 0.35,
  widest = Infinity,
): Bands {
  const step = (end - start) / Math.max(1, count);
  const width = Math.min(step * (1 - air), widest);
  const center = (index: number) => start + step * (index + 0.5);
  return { step, width, center, start: (index) => center(index) - width / 2 };
}

/** Round numbers that enclose the values: 0, 500, 1,000, 1,500. */
export function niceTicks([low, high]: Range, about = 4): number[] {
  if (low === high) return niceTicks([Math.min(0, low), high || 1], about);
  const step = niceStep((high - low) / about);
  const first = Math.floor(low / step + 1e-9);
  const last = Math.ceil(high / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, index) =>
    // 3 × 0.1 is 0.30000000000000004.
    Number(((first + index) * step).toPrecision(12)),
  );
}

function niceStep(rough: number): number {
  const power = 10 ** Math.floor(Math.log10(rough));
  const nice = [1, 2, 2.5, 5, 10].find((step) => step * power >= rough);
  return (nice ?? 10) * power;
}

/** The lowest and highest value there is. Bars have to start at zero. */
export function extentOf(
  values: readonly (number | null | undefined)[],
  { fromZero = false } = {},
): Range {
  const known = values.filter((value) => typeof value === 'number');
  if (fromZero) known.push(0);
  return known.length
    ? known.reduce<Range>(
        ([low, high], value) => [Math.min(low, value), Math.max(high, value)],
        [Infinity, -Infinity],
      )
    : [0, 1];
}
