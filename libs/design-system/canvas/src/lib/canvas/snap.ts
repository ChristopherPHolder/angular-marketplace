import { Rectangle } from '@marketplace/toolkit/geometry';
import { Point } from './view';

/** A line that things on a canvas like to stop at. One of the two is enough. */
export interface Guide {
  /** Of a line from top to bottom. */
  readonly x?: number;
  /** Of a line from left to right. */
  readonly y?: number;
}

export interface Snapped extends Point {
  /** Where it stopped, to be drawn while somebody drags. */
  readonly guides: readonly Guide[];
}

/** Moves a box onto the nearest line its edges or its middle come close to. */
export function snapBox(
  box: Rectangle,
  guides: readonly Guide[],
  reach: number,
): Snapped {
  const across = nearest(
    [box.x, box.x + box.width / 2, box.x + box.width],
    guides.flatMap(({ x }) => x ?? []),
    reach,
  );
  const down = nearest(
    [box.y, box.y + box.height / 2, box.y + box.height],
    guides.flatMap(({ y }) => y ?? []),
    reach,
  );
  return {
    x: box.x + (across?.by ?? 0),
    y: box.y + (down?.by ?? 0),
    guides: [
      ...(across ? [{ x: across.line }] : []),
      ...(down ? [{ y: down.line }] : []),
    ],
  };
}

/** The edges and the middle of other things, so that all of them line up. */
export function guidesOf(boxes: readonly Rectangle[]): readonly Guide[] {
  return boxes.flatMap(({ x, y, width, height }) => [
    { x },
    { x: x + width / 2 },
    { x: x + width },
    { y },
    { y: y + height / 2 },
    { y: y + height },
  ]);
}

function nearest(
  edges: readonly number[],
  lines: readonly number[],
  reach: number,
): { readonly by: number; readonly line: number } | undefined {
  let best: { by: number; line: number } | undefined;
  for (const line of lines) {
    for (const edge of edges) {
      const by = line - edge;
      const isCloser = Math.abs(by) < Math.abs(best?.by ?? Infinity);
      if (Math.abs(by) <= reach && isCloser) best = { by, line };
    }
  }
  return best;
}
