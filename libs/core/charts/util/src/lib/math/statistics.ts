import { niceTicks, extentOf } from './scales';

export interface Bin {
  readonly from: number;
  readonly to: number;
  readonly count: number;
}

/** Counts how many values fall between round numbers. */
export function histogramBins(values: readonly number[], about = 10): Bin[] {
  if (!values.length) return [];
  const edges = niceTicks(extentOf(values), about);
  const last = edges.length - 2;
  return edges.slice(0, -1).map((from, index) => {
    const to = edges[index + 1];
    const count = values.filter(
      (value) =>
        value >= from && (value < to || (index === last && value === to)),
    ).length;
    return { from, to, count };
  });
}

/** The five numbers behind a box plot. */
export interface Spread {
  readonly low: number;
  readonly quarter: number;
  readonly median: number;
  readonly threeQuarters: number;
  readonly high: number;
  /** Too far away from the others to count as normal. */
  readonly outliers: readonly number[];
}

export function spreadOf(values: readonly number[]): Spread | undefined {
  if (!values.length) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const quarter = quantile(sorted, 0.25);
  const threeQuarters = quantile(sorted, 0.75);
  const reach = (threeQuarters - quarter) * 1.5;
  const isNormal = (value: number) =>
    value >= quarter - reach && value <= threeQuarters + reach;
  const normal = sorted.filter(isNormal);
  return {
    low: normal[0],
    quarter,
    median: quantile(sorted, 0.5),
    threeQuarters,
    high: normal[normal.length - 1],
    outliers: sorted.filter((value) => !isNormal(value)),
  };
}

function quantile(sorted: readonly number[], share: number): number {
  const place = (sorted.length - 1) * share;
  const below = Math.floor(place);
  const above = Math.min(below + 1, sorted.length - 1);
  return sorted[below] + (sorted[above] - sorted[below]) * (place - below);
}
