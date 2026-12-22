import { ChartSeries, ChartSlice } from '../drawing';
import { Range } from './scales';

/**
 * Puts series on top of each other. Each value becomes where it starts and
 * ends; what is below zero is stacked downwards.
 */
export function stack(series: readonly ChartSeries[]): Range[][] {
  const above: number[] = [];
  const below: number[] = [];
  return series.map(({ values }) =>
    values.map((value, index) => {
      const amount = value ?? 0;
      const side = amount < 0 ? below : above;
      const start = side[index] ?? 0;
      side[index] = start + amount;
      return [start, side[index]];
    }),
  );
}

/** Where each change starts and ends, when one follows the other. */
export function runningTotal(changes: readonly number[]): Range[] {
  let total = 0;
  return changes.map((change) => {
    const start = total;
    total += change;
    return [start, total];
  });
}

/** Keeps the largest and adds up the rest, so every part can be told apart. */
export function foldSmall(
  slices: readonly ChartSlice[],
  most: number,
  other: string,
): ChartSlice[] {
  const sorted = [...slices].sort((a, b) => b.value - a.value);
  if (sorted.length <= most) return sorted;
  const rest = sorted.splice(most - 1);
  const value = rest.reduce((sum, slice) => sum + slice.value, 0);
  return [...sorted, { label: other, value }];
}
