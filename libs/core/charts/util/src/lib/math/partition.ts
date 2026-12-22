import { ChartSlice } from '../drawing';
import { Box } from './paths';

export interface PlacedSlice extends Box {
  readonly slice: ChartSlice;
  readonly index: number;
}

/**
 * Fills a box with rectangles as large as their values, as square as possible.
 * Expects the largest first.
 */
export function squarify(
  slices: readonly ChartSlice[],
  box: Box,
): PlacedSlice[] {
  const total = slices.reduce((sum, { value }) => sum + value, 0);
  if (total <= 0) return [];
  const scale = (box.width * box.height) / total;
  const items = slices
    .map((slice, index) => ({ slice, index, area: slice.value * scale }))
    .filter(({ area }) => area > 0);
  const placed: PlacedSlice[] = [];
  let free = box;
  while (items.length) {
    const side = Math.min(free.width, free.height);
    let count = 1;
    while (
      count < items.length &&
      worstShape(items.slice(0, count + 1), side) <=
        worstShape(items.slice(0, count), side)
    ) {
      count++;
    }
    const row = items.splice(0, count);
    const depth = sumOf(row) / side;
    const isTall = free.width >= free.height;
    let offset = 0;
    for (const { slice, index, area } of row) {
      const length = area / depth;
      placed.push(
        isTall
          ? {
              slice,
              index,
              x: free.x,
              y: free.y + offset,
              width: depth,
              height: length,
            }
          : {
              slice,
              index,
              x: free.x + offset,
              y: free.y,
              width: length,
              height: depth,
            },
      );
      offset += length;
    }
    free = isTall
      ? { ...free, x: free.x + depth, width: free.width - depth }
      : { ...free, y: free.y + depth, height: free.height - depth };
  }
  return placed;
}

function worstShape(row: readonly { area: number }[], side: number): number {
  const depth = sumOf(row) / side;
  return Math.max(
    ...row.map(({ area }) => {
      const length = area / depth;
      return Math.max(length / depth, depth / length);
    }),
  );
}

const sumOf = (row: readonly { area: number }[]) =>
  row.reduce((sum, { area }) => sum + area, 0);
