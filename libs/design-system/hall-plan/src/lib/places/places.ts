import {
  HallPart,
  HallPlan,
  HallPoint,
  SeatMark,
  boundsOfPart,
  cornersOf,
  placesIn,
} from '@marketplace/toolkit/hall-plan';

/** What somebody can choose: a seat, or an area where people stand. */
export interface PlaceOnPlan extends HallPoint {
  /** `A/8/14` for a seat, `S` for the whole area. */
  readonly id: string;
  readonly partId: string;
  readonly row?: string;
  readonly angle: number;
  readonly mark?: SeatMark;
  /** Only where people stand. */
  readonly outline?: readonly HallPoint[];
}

/**
 * How a place is doing. Each has a shape of its own, not only a color:
 * - `open`: filled, can be had
 * - `taken`: small and gray
 * - `held`: only its edge
 * - `inside`: filled, with a ring around it
 */
export type PlaceState = 'open' | 'taken' | 'held' | 'inside';

export type Direction = 'up' | 'down' | 'left' | 'right';

const SEAT_RADIUS = 0.21;
/** A finger is about so wide, in pixels. */
const FINGER = 14;

export function placesOnPlan(
  plan: HallPlan,
  floor?: string,
): readonly PlaceOnPlan[] {
  return partsOn(plan, floor).flatMap(placesOfPart);
}

/** Without a floor of its own, a part is on all of them. */
export function partsOn(plan: HallPlan, floor?: string): readonly HallPart[] {
  return plan.parts.filter((part) => isOn(part, floor));
}

export function isOn(
  thing: { readonly floor?: string },
  floor: string | undefined,
): boolean {
  return !floor || !thing.floor || thing.floor === floor;
}

export function placesOfPart(part: HallPart): readonly PlaceOnPlan[] {
  if (part.kind !== 'standing') return placesIn(part);
  const { x, y, width, height } = boundsOfPart(part);
  return [
    {
      id: part.id,
      partId: part.id,
      x: x + width / 2,
      y: y + height / 2,
      angle: part.angle ?? 0,
      outline: cornersOf(part),
    },
  ];
}

/** What is under a pointer. Seats that look tiny are still easy to hit. */
export function placeAt(
  places: readonly PlaceOnPlan[],
  at: HallPoint,
  zoom: number,
): PlaceOnPlan | undefined {
  const reach = Math.max(0.3, Math.min(FINGER / zoom, 0.8));
  let nearest: PlaceOnPlan | undefined;
  let least = reach;
  for (const place of places) {
    if (place.outline) continue;
    const distance = Math.hypot(place.x - at.x, place.y - at.y);
    if (distance <= least) [nearest, least] = [place, distance];
  }
  return (
    nearest ??
    places.find(({ outline }) => outline !== undefined && isWithin(at, outline))
  );
}

/** All between two corners, whichever way somebody drew them. */
export function placesBetween(
  places: readonly PlaceOnPlan[],
  one: HallPoint,
  other: HallPoint,
): readonly PlaceOnPlan[] {
  const [left, right] = [Math.min(one.x, other.x), Math.max(one.x, other.x)];
  const [top, bottom] = [Math.min(one.y, other.y), Math.max(one.y, other.y)];
  return places.filter(
    ({ x, y }) => x >= left && x <= right && y >= top && y <= bottom,
  );
}

/** The closest place that way. One a little to the side is better than one far behind. */
export function nextPlace(
  places: readonly PlaceOnPlan[],
  from: PlaceOnPlan,
  direction: Direction,
): PlaceOnPlan | undefined {
  const isAcross = direction === 'left' || direction === 'right';
  const way = direction === 'left' || direction === 'up' ? -1 : 1;
  let best: PlaceOnPlan | undefined;
  let least = Infinity;
  for (const place of places) {
    const right = place.x - from.x;
    const down = place.y - from.y;
    const ahead = (isAcross ? right : down) * way;
    if (ahead < 0.1) continue;
    const aside = Math.abs(isAcross ? down : right);
    // Along a row, the next seat of the same row comes first, also around a bend.
    const isSameRow =
      isAcross && place.row !== undefined && isRowOf(place, from);
    const cost = ahead + aside * (isSameRow ? 0.5 : 3);
    if (cost < least) [best, least] = [place, cost];
  }
  return best;
}

export function isRowOf(one: PlaceOnPlan, other: PlaceOnPlan): boolean {
  return one.partId === other.partId && one.row === other.row;
}

/** Many seats as one shape, so that thousands of them stay quick to draw. */
export function outlineOf(
  places: readonly PlaceOnPlan[],
  radius = SEAT_RADIUS,
): string {
  return places.map((place) => shapeOf(place, radius)).join('');
}

/** A seat is round, a place for a wheelchair is square, and a blocked one is a cross. */
function shapeOf(
  { x, y, angle, mark, outline }: PlaceOnPlan,
  radius: number,
): string {
  if (outline) return `${polygon(outline)}`;
  const at = (right: number, down: number) => {
    const turn = (angle * Math.PI) / 180;
    return `${round(x + right * Math.cos(turn) - down * Math.sin(turn))} ${round(
      y + right * Math.sin(turn) + down * Math.cos(turn),
    )}`;
  };
  const r = radius;
  if (mark === 'wheelchair' || mark === 'companion') {
    return `M${at(-r, -r)}L${at(r, -r)}L${at(r, r)}L${at(-r, r)}Z`;
  }
  if (mark === 'blocked') {
    const [thick, long] = [r * 0.25, r * 0.9];
    return (
      `M${at(-long, -thick)}L${at(long, -thick)}L${at(long, thick)}L${at(-long, thick)}Z` +
      `M${at(-thick, -long)}L${at(thick, -long)}L${at(thick, long)}L${at(-thick, long)}Z`
    );
  }
  return `M${round(x - r)} ${round(y)}a${r} ${r} 0 1 0 ${round(2 * r)} 0a${r} ${r} 0 1 0 ${round(-2 * r)} 0`;
}

export function polygon(corners: readonly HallPoint[]): string {
  return corners.length
    ? `M${corners.map(({ x, y }) => `${round(x)} ${round(y)}`).join('L')}Z`
    : '';
}

/** Whether a point is in a shape: a line to the right crosses its edges an odd number of times. */
export function isWithin(
  { x, y }: HallPoint,
  corners: readonly HallPoint[],
): boolean {
  let isInside = false;
  corners.forEach((one, index) => {
    const other = corners[(index || corners.length) - 1];
    if (
      one.y > y !== other.y > y &&
      x < ((other.x - one.x) * (y - one.y)) / (other.y - one.y) + one.x
    ) {
      isInside = !isInside;
    }
  });
  return isInside;
}

/** The first and the last seat of each row, to write its name beside them. */
export function rowEnds(
  places: readonly PlaceOnPlan[],
): readonly { readonly row: string; readonly at: HallPoint }[] {
  const rows = new Map<string, PlaceOnPlan[]>();
  for (const place of places) {
    if (place.row === undefined) continue;
    rows.set(place.row, [...(rows.get(place.row) ?? []), place]);
  }
  return [...rows].flatMap(([row, seats]) => {
    const [first, second = first] = seats;
    const last = seats[seats.length - 1];
    const beforeLast = seats[seats.length - 2] ?? last;
    return [
      { row, at: beyond(second, first) },
      ...(seats.length > 1 ? [{ row, at: beyond(beforeLast, last) }] : []),
    ];
  });
}

/** Half a meter further on the line from one seat to the next. */
function beyond(from: HallPoint, to: HallPoint): HallPoint {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  return length
    ? {
        x: to.x + ((to.x - from.x) / length) * 0.55,
        y: to.y + ((to.y - from.y) / length) * 0.55,
      }
    : { x: to.x - 0.55, y: to.y };
}

const round = (value: number) => Math.round(value * 1000) / 1000;
