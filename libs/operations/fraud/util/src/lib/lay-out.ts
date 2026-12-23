import { Connections } from './connections';

export interface PlacedNode {
  readonly id: string;
  readonly x: number;
  readonly y: number;
}

export interface PlacedLink {
  readonly from: PlacedNode;
  readonly to: PlacedNode;
}

export interface PlacedConnections {
  readonly width: number;
  readonly height: number;
  readonly nodes: ReadonlyMap<string, PlacedNode>;
  readonly links: readonly PlacedLink[];
}

/** Between one circle and the next. */
const GAP = 170;
/** So nothing at the edge is cut off. */
const EDGE = 90;

/**
 * The account in the middle, what it shares around it, and those it shares it
 * with around that. Everything is as far out as it is steps away, and as close
 * as possible to what it is connected with.
 */
export function layOut({ accounts, links }: Connections): PlacedConnections {
  const [middle] = accounts;
  if (!middle) {
    return { width: 2 * EDGE, height: 2 * EDGE, nodes: new Map(), links: [] };
  }
  const neighbours = neighboursOf(links);
  const circles = circlesAround(middle.id, neighbours);
  const angles = new Map<string, number>([[middle.id, 0]]);
  const found: PlacedNode[] = [];

  circles.forEach((circle, step) => {
    // Whoever hangs on the same thing stands next to each other.
    const wanted = circle
      .map((id) => ({
        id,
        angle: Math.min(
          ...(neighbours.get(id) ?? [])
            .map((other) => angles.get(other))
            .filter((angle) => angle !== undefined),
          2 * Math.PI,
        ),
      }))
      .sort((a, b) => a.angle - b.angle);
    wanted.forEach(({ id }, index) => {
      const angle =
        (2 * Math.PI * index) / wanted.length + (step % 2 ? 0 : Math.PI / 8);
      if (step) angles.set(id, angle);
      found.push({
        id,
        x: Math.round(step * GAP * Math.cos(angle)),
        y: Math.round(step * GAP * Math.sin(angle)),
      });
    });
  });

  // Only as large as what is in it: on a phone, empty space hides the rest.
  const [xs, ys] = [found.map(({ x }) => x), found.map(({ y }) => y)];
  const [left, top] = [Math.min(...xs) - EDGE, Math.min(...ys) - EDGE];
  const nodes = new Map(
    found.map(({ id, x, y }) => [id, { id, x: x - left, y: y - top }]),
  );
  return {
    width: Math.max(...xs) + EDGE - left,
    height: Math.max(...ys) + EDGE - top,
    nodes,
    links: links.flatMap(({ accountId, thingId }) => {
      const [from, to] = [nodes.get(accountId), nodes.get(thingId)];
      return from && to ? [{ from, to }] : [];
    }),
  };
}

function neighboursOf(
  links: Connections['links'],
): ReadonlyMap<string, readonly string[]> {
  const all = new Map<string, string[]>();
  for (const { accountId, thingId } of links) {
    all.set(accountId, [...(all.get(accountId) ?? []), thingId]);
    all.set(thingId, [...(all.get(thingId) ?? []), accountId]);
  }
  return all;
}

/** Everything by how many steps away it is. */
function circlesAround(
  start: string,
  neighbours: ReadonlyMap<string, readonly string[]>,
): readonly (readonly string[])[] {
  const circles: string[][] = [];
  const seen = new Set([start]);
  let circle = [start];
  while (circle.length) {
    circles.push(circle);
    const next = circle.flatMap((id) => neighbours.get(id) ?? []);
    circle = [...new Set(next)].filter((id) => !seen.has(id));
    circle.forEach((id) => seen.add(id));
  }
  return circles;
}
