interface Point {
  readonly x: number;
  readonly y: number;
}

interface OnThePage {
  readonly element: HTMLElement;
}

/** The one that is closest to a point, whatever its size. */
export function nearestTo<T extends OnThePage>(
  all: readonly T[],
  point: Point,
): T | undefined {
  const measured = all.map((one) => ({
    one,
    distance: distanceTo(one.element.getBoundingClientRect(), point),
  }));
  return measured.sort((one, other) => one.distance - other.distance)[0]?.one;
}

/** In the order people read them. */
export const inOrder = <T extends OnThePage>(all: Iterable<T>): readonly T[] =>
  [...all].sort((one, other) => (follows(one.element, other.element) ? 1 : -1));

/** `one` comes after `other` on the page. */
export const follows = (one: Node, other: Node) =>
  Boolean(
    other.compareDocumentPosition(one) & Node.DOCUMENT_POSITION_FOLLOWING,
  );

function distanceTo(
  { left, right, top, bottom }: DOMRect,
  { x, y }: Point,
): number {
  const across = Math.max(left - x, 0, x - right);
  const down = Math.max(top - y, 0, y - bottom);
  return Math.hypot(across, down);
}
