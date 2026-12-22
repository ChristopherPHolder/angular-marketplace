import { cornersOf, placesOf, stageOf } from './hall-places';
import type { HallPlan, HallPoint, LandmarkKind } from './hall-plan';

/**
 * What somebody sees, as if on a window in front of them: `0, 0` is straight
 * ahead at eye height, 1 to the right is 45 degrees to the side, and y grows
 * downwards.
 */
export interface SeatView {
  readonly kind: LandmarkKind;
  /** Of the stage, the farthest first, so what is near covers what is far. */
  readonly surfaces: readonly SeenSurface[];
  /** Somebody in the middle of the stage, to compare. Missing for a screen. */
  readonly person?: {
    readonly x: number;
    readonly top: number;
    readonly foot: number;
  };
  /** Heads in front, the farthest first. */
  readonly heads: readonly {
    readonly x: number;
    readonly y: number;
    readonly size: number;
  }[];
}

export interface SeenSurface {
  readonly kind: 'back' | 'top' | 'front';
  readonly outline: readonly HallPoint[];
}

/** Sitting. */
const EYES = 1.2;
const HEAD = { height: 1.28, size: 0.12 };
/** Rows farther away are higher, so people see over each other. Meters for a meter. */
const RISE = 0.12;
const FLOOR_HEIGHT = 4;
const PERSON = 1.75;
const HEADS = { distance: 9, most: 80 };
/** What is closer than this is beside somebody, not in front. */
const NEAREST = 0.6;

/** How low and how high the thing to look at is. */
const HEIGHTS: Partial<Record<LandmarkKind, { floor: number; back: number }>> =
  {
    stage: { floor: 1, back: 6 },
    screen: { floor: 1.2, back: 7 },
    pitch: { floor: 0, back: 0 },
  };

/** A rough view from a seat. Nothing when there is no stage, or no such seat. */
export function seatView(
  plan: HallPlan,
  placeId: string,
): SeatView | undefined {
  const places = placesOf(plan);
  const seat = places.find(({ id }) => id === placeId);
  const stage = stageOf(plan);
  if (!seat || !stage) return undefined;
  const { landmark, middle } = stage;
  const { floor, back } = HEIGHTS[landmark.kind] ?? { floor: 0, back: 0 };

  const away = Math.hypot(middle.x - seat.x, middle.y - seat.y) || 1;
  const ahead = {
    x: (middle.x - seat.x) / away,
    y: (middle.y - seat.y) / away,
  };
  const levelOf = (name?: string) =>
    Math.max(0, plan.floors?.indexOf(name ?? '') ?? 0) * FLOOR_HEIGHT;
  const eyes = EYES + RISE * away + levelOf(seat.floor);
  /** Where a point is from the seat: how far ahead, and how far to the right. */
  const from = ({ x, y }: HallPoint) => ({
    depth: (x - seat.x) * ahead.x + (y - seat.y) * ahead.y,
    side: (y - seat.y) * ahead.x - (x - seat.x) * ahead.y,
  });
  const see = (point: HallPoint, height: number): HallPoint => {
    const { depth, side } = from(point);
    const near = Math.max(depth, NEAREST);
    return { x: side / near, y: (eyes - height) / near };
  };

  const corners = cornersOf(landmark);
  const sides = corners
    .map((corner, index) => ({
      ends: [corner, corners[(index + 1) % corners.length]] as const,
    }))
    .map(({ ends: [a, b] }) => ({
      a,
      b,
      depth: from({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }).depth,
    }))
    .sort((one, other) => other.depth - one.depth);
  const centre = from(middle).depth;
  const wall = (
    kind: SeenSurface['kind'],
    { a, b }: (typeof sides)[number],
    low: number,
    high: number,
  ): SeenSurface => ({
    kind,
    outline: [see(a, high), see(b, high), see(b, low), see(a, low)],
  });

  return {
    kind: landmark.kind,
    surfaces: [
      ...(back > floor
        ? sides
            .filter(({ depth }) => depth > centre + 0.01)
            .map((side) => wall('back', side, floor, back))
        : []),
      { kind: 'top', outline: corners.map((corner) => see(corner, floor)) },
      ...(floor
        ? sides
            .filter(({ depth }) => depth < centre - 0.01)
            .map((side) => wall('front', side, 0, floor))
        : []),
    ],
    ...(landmark.kind === 'screen'
      ? {}
      : {
          person: {
            x: see(middle, floor).x,
            top: see(middle, floor + PERSON).y,
            foot: see(middle, floor).y,
          },
        }),
    heads: places
      .filter(({ floor: name }) => name === seat.floor)
      .map((place) => ({ ...from(place), place }))
      .filter(
        ({ depth, side }) =>
          depth > NEAREST && depth < HEADS.distance && Math.abs(side) < depth,
      )
      .sort((one, other) => one.depth - other.depth)
      .slice(0, HEADS.most)
      .reverse()
      .map(({ depth, place }) => {
        const toStage = Math.hypot(middle.x - place.x, middle.y - place.y);
        return {
          ...see(place, HEAD.height + RISE * toStage + levelOf(place.floor)),
          size: HEAD.size / depth,
        };
      }),
  };
}
