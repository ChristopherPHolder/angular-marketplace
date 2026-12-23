import {
  HallLandmark,
  HallPart,
  HallPlan,
  HallPoint,
  LandmarkKind,
  MarkedSeat,
  RowsPart,
  SeatMark,
  boundsOfPart,
  cornersOf,
  levelsOf,
  placesIn,
} from '@marketplace/toolkit/hall-plan';
import { rowsFor } from './row-shape';

/** Something on a plan that can be moved: a part with places, or a landmark. */
export type PlanThing = HallPart | HallLandmark;

/** What can be added, by the button it has. */
export type NewThing = HallPart['kind'] | 'long-table' | LandmarkKind;

export type Edge = 'left' | 'middle' | 'right' | 'top' | 'center' | 'bottom';

/** Things stop at every tenth of a meter. */
export const PLAN_STEP = 0.1;

const LANDMARK_SIZES: Readonly<
  Record<LandmarkKind, readonly [number, number]>
> = {
  stage: [10, 5],
  screen: [8, 0.4],
  pitch: [40, 20],
  entrance: [2, 0.6],
  exit: [2, 0.6],
  bar: [5, 1.2],
  stairs: [2, 3],
  wall: [6, 0.3],
};

export function thingsOf(plan: HallPlan): readonly PlanThing[] {
  return [...plan.landmarks, ...plan.parts];
}

export function isPart(thing: PlanThing): thing is HallPart {
  return (
    thing.kind === 'rows' || thing.kind === 'table' || thing.kind === 'standing'
  );
}

/** Adds one of these, and says what it is called, so it can be chosen right away. */
export function addThing(
  plan: HallPlan,
  kind: NewThing,
  at: HallPoint,
  floor?: string,
): { readonly plan: HallPlan; readonly id: string } {
  const id = freeId(plan, kind);
  const basics = { id, at: snap(at), ...(floor ? { floor } : {}) };
  switch (kind) {
    case 'rows':
      return {
        id,
        plan: withPart(plan, {
          ...basics,
          kind,
          name: id,
          rows: rowsFor({
            rows: 6,
            seats: 10,
            growth: 0,
            naming: 'numbers',
            firstName: '1',
            numbering: 'from-left',
            isStaggered: false,
            aisles: [],
          }),
        }),
      };
    case 'table':
    case 'long-table':
      return {
        id,
        plan: withPart(plan, {
          ...basics,
          kind: 'table',
          shape: kind === 'table' ? 'round' : 'long',
          name: id,
          seats: kind === 'table' ? 8 : 10,
        }),
      };
    case 'standing':
      return {
        id,
        plan: withPart(plan, {
          ...basics,
          kind,
          name: id,
          outline: rectangle(8, 5),
          capacity: 100,
        }),
      };
    default:
      return {
        id,
        plan: {
          ...plan,
          landmarks: [
            ...plan.landmarks,
            { ...basics, kind, outline: rectangle(...LANDMARK_SIZES[kind]) },
          ],
        },
      };
  }
}

/** Changes one thing. A part with a new id takes its places along. */
export function changeThing(
  plan: HallPlan,
  id: string,
  change: (thing: PlanThing) => PlanThing,
): HallPlan {
  return {
    ...plan,
    parts: plan.parts.map((part) =>
      part.id === id ? (change(part) as HallPart) : part,
    ),
    landmarks: plan.landmarks.map((landmark) =>
      landmark.id === id ? (change(landmark) as HallLandmark) : landmark,
    ),
  };
}

export function removeThings(
  plan: HallPlan,
  ids: ReadonlySet<string>,
): HallPlan {
  return {
    ...plan,
    parts: plan.parts.filter(({ id }) => !ids.has(id)),
    landmarks: plan.landmarks.filter(({ id }) => !ids.has(id)),
  };
}

/** Moves things together. None of them leaves the hall, so they keep their distances. */
export function moveThings(
  plan: HallPlan,
  ids: ReadonlySet<string>,
  by: HallPoint,
): HallPlan {
  const moved = thingsOf(plan).filter(({ id }) => ids.has(id));
  if (!moved.length) return plan;
  const xs = moved.map(({ at }) => at.x);
  const ys = moved.map(({ at }) => at.y);
  const right = between(by.x, -Math.min(...xs), plan.width - Math.max(...xs));
  const down = between(by.y, -Math.min(...ys), plan.depth - Math.max(...ys));
  return changeAll(plan, ids, (thing) => ({
    ...thing,
    at: snap({ x: thing.at.x + right, y: thing.at.y + down }),
  }));
}

/** Beside the ones they come from, with names of their own. */
export function duplicateThings(
  plan: HallPlan,
  ids: ReadonlySet<string>,
): { readonly plan: HallPlan; readonly ids: ReadonlySet<string> } {
  const added = new Set<string>();
  let next = plan;
  for (const thing of thingsOf(plan)) {
    if (!ids.has(thing.id)) continue;
    const id = freeId(next, kindOf(thing));
    const at = snap({
      x: Math.min(plan.width, thing.at.x + 1),
      y: Math.min(plan.depth, thing.at.y + 1),
    });
    added.add(id);
    next = isPart(thing)
      ? withPart(next, { ...thing, id, at, name: id })
      : { ...next, landmarks: [...next.landmarks, { ...thing, id, at }] };
  }
  return { plan: next, ids: added };
}

/**
 * The same on the other side of the hall, such as the right half of the stalls.
 * Rows count the other way there, so seat 1 is at the aisle on both sides.
 */
export function mirrorThings(
  plan: HallPlan,
  ids: ReadonlySet<string>,
): { readonly plan: HallPlan; readonly ids: ReadonlySet<string> } {
  const copies = duplicateThings(plan, ids);
  const originals = thingsOf(plan).filter(({ id }) => ids.has(id));
  const names = [...copies.ids];
  return {
    ids: copies.ids,
    plan: changeAll(copies.plan, copies.ids, (copy) => {
      const from = originals[names.indexOf(copy.id)];
      const flipped = {
        ...copy,
        at: snap({ x: plan.width - from.at.x, y: from.at.y }),
        ...(from.angle ? { angle: -from.angle } : {}),
      };
      if (flipped.kind === 'rows') {
        return { ...flipped, rows: flipped.rows.map(flipRow) };
      }
      return 'outline' in flipped
        ? {
            ...flipped,
            outline: flipped.outline.map(({ x, y }) => ({ x: -x, y })),
          }
        : flipped;
    }),
  };
}

/** Puts several things in one line, by what people see of them. */
export function alignThings(
  plan: HallPlan,
  ids: ReadonlySet<string>,
  edge: Edge,
): HallPlan {
  const boxes = new Map(
    thingsOf(plan)
      .filter(({ id }) => ids.has(id))
      .map((thing) => [thing.id, boundsOfThing(thing)]),
  );
  if (boxes.size < 2) return plan;
  const all = [...boxes.values()];
  const left = Math.min(...all.map(({ x }) => x));
  const right = Math.max(...all.map(({ x, width }) => x + width));
  const top = Math.min(...all.map(({ y }) => y));
  const bottom = Math.max(...all.map(({ y, height }) => y + height));
  return changeAll(plan, ids, (thing) => {
    const box = boxes.get(thing.id) ?? boundsOfThing(thing);
    const by = {
      left: { x: left - box.x, y: 0 },
      middle: { x: (left + right) / 2 - box.x - box.width / 2, y: 0 },
      right: { x: right - box.x - box.width, y: 0 },
      top: { x: 0, y: top - box.y },
      center: { x: 0, y: (top + bottom) / 2 - box.y - box.height / 2 },
      bottom: { x: 0, y: bottom - box.y - box.height },
    }[edge];
    return {
      ...thing,
      at: snap({ x: thing.at.x + by.x, y: thing.at.y + by.y }),
    };
  });
}

/** The same room between all of them. The two at the ends stay. */
export function spreadThings(
  plan: HallPlan,
  ids: ReadonlySet<string>,
  way: 'across' | 'down',
): HallPlan {
  const [at, size] =
    way === 'across' ? (['x', 'width'] as const) : (['y', 'height'] as const);
  const boxes = thingsOf(plan)
    .filter(({ id }) => ids.has(id))
    .map((thing) => ({ id: thing.id, box: boundsOfThing(thing) }))
    .sort((a, b) => a.box[at] - b.box[at]);
  if (boxes.length < 3) return plan;
  const first = boxes[0].box;
  const last = boxes[boxes.length - 1].box;
  const filled = boxes.reduce((sum, { box }) => sum + box[size], 0);
  const gap = (last[at] + last[size] - first[at] - filled) / (boxes.length - 1);
  const moves = new Map<string, number>();
  let next = first[at];
  for (const { id, box } of boxes) {
    moves.set(id, next - box[at]);
    next += box[size] + gap;
  }
  return changeAll(plan, ids, (thing) => ({
    ...thing,
    at: snap({ ...thing.at, [at]: thing.at[at] + (moves.get(thing.id) ?? 0) }),
  }));
}

/** Marks seats as blocked, for wheelchairs and so on. Without a mark, they are plain again. */
export function markPlaces(
  plan: HallPlan,
  placeIds: Iterable<string>,
  mark: SeatMark | undefined,
): HallPlan {
  const wanted = new Set(placeIds);
  return {
    ...plan,
    parts: plan.parts.map((part) => {
      const seats = placesIn(part).filter(({ id }) => wanted.has(id));
      if (!seats.length || part.kind === 'standing') return part;
      if (part.kind === 'table') {
        return withMarks(
          part,
          seats.map(({ seat }) => seat),
          mark,
        );
      }
      return {
        ...part,
        rows: part.rows.map((row) => {
          const inRow = seats.filter((seat) => seat.row === row.name);
          return inRow.length
            ? withMarks(
                row,
                inRow.map(({ seat }) => seat),
                mark,
              )
            : row;
        }),
      };
    }),
  };
}

/** Sold places this plan doesn't have any more. Nobody may lose a seat they paid for. */
export function missingPlaces(
  plan: HallPlan,
  sold: Iterable<string>,
): readonly string[] {
  const known = new Set<string>();
  for (const part of plan.parts) {
    known.add(part.id);
    for (const { id, mark } of placesIn(part)) {
      if (mark !== 'blocked') known.add(id);
    }
  }
  return [...new Set(sold)].filter((id) => {
    const levels = levelsOf(id);
    const part = plan.parts.find((one) => one.id === levels.at(-1));
    return part?.kind === 'standing' ? false : !known.has(id);
  });
}

export function boundsOfThing(thing: PlanThing) {
  if (isPart(thing)) return boundsOfPart(thing);
  const corners = cornersOf(thing);
  const xs = corners.map(({ x }) => x);
  const ys = corners.map(({ y }) => y);
  const [x, y] = [Math.min(...xs), Math.min(...ys)];
  return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
}

/** Around the middle, with the first corner at the top left. */
export function rectangle(width: number, depth: number): readonly HallPoint[] {
  const [x, y] = [width / 2, depth / 2];
  return [
    { x: -x, y: -y },
    { x, y: -y },
    { x, y },
    { x: -x, y },
  ];
}

/** Another corner in the middle of an edge, to make a bend there. */
export function addCorner(
  outline: readonly HallPoint[],
  after: number,
): readonly HallPoint[] {
  const one = outline[after];
  const other = outline[(after + 1) % outline.length];
  const middle = snap({ x: (one.x + other.x) / 2, y: (one.y + other.y) / 2 });
  return [...outline.slice(0, after + 1), middle, ...outline.slice(after + 1)];
}

/** Rows are called `A`, `B`; tables `T1`; areas `S1`; a second bar is `bar-2`. */
function freeId(plan: HallPlan, kind: NewThing): string {
  const taken = new Set(thingsOf(plan).map(({ id }) => id));
  const names = function* () {
    if (kind === 'rows') {
      for (let code = 65; code <= 90; code++) yield String.fromCharCode(code);
      for (let number = 1; ; number++) yield `R${number}`;
    }
    if (kind === 'table' || kind === 'long-table') {
      for (let number = 1; ; number++) yield `T${number}`;
    }
    if (kind === 'standing')
      for (let number = 1; ; number++) yield `S${number}`;
    yield kind;
    for (let number = 2; ; number++) yield `${kind}-${number}`;
  };
  for (const name of names()) if (!taken.has(name)) return name;
  throw new Error('There is always another name');
}

const kindOf = (thing: PlanThing): NewThing => thing.kind;

function withPart(plan: HallPlan, part: HallPart): HallPlan {
  return { ...plan, parts: [...plan.parts, part] };
}

function changeAll(
  plan: HallPlan,
  ids: ReadonlySet<string>,
  change: (thing: PlanThing) => PlanThing,
): HallPlan {
  return [...ids].reduce((next, id) => changeThing(next, id, change), plan);
}

function flipRow(row: RowsPart['rows'][number]): RowsPart['rows'][number] {
  const { seats, step = 1, shift, aisles, ...rest } = row;
  return {
    ...rest,
    seats,
    step: -step,
    ...(shift ? { shift: -shift } : {}),
    ...(aisles
      ? { aisles: aisles.map((after) => seats - after).sort((a, b) => a - b) }
      : {}),
  };
}

function withMarks<Marked extends { readonly marks?: readonly MarkedSeat[] }>(
  marked: Marked,
  seats: readonly number[],
  mark: SeatMark | undefined,
): Marked {
  const others = (marked.marks ?? []).filter(
    ({ seat }) => !seats.includes(seat),
  );
  const marks = [
    ...others,
    ...(mark ? seats.map((seat) => ({ seat, mark })) : []),
  ].sort((a, b) => a.seat - b.seat);
  return { ...marked, marks: marks.length ? marks : undefined };
}

/** 0.1 + 0.2 isn't 0.3, and people read these numbers. */
const snap = ({ x, y }: HallPoint): HallPoint => ({ x: round(x), y: round(y) });
const round = (value: number) => Number(value.toFixed(2));
const between = (value: number, least: number, most: number) =>
  Math.min(most, Math.max(least, value));

/** In square meters, whatever shape it has. */
export function areaOf(outline: readonly HallPoint[]): number {
  const twice = outline.reduce((sum, one, index) => {
    const next = outline[(index + 1) % outline.length];
    return sum + one.x * next.y - next.x * one.y;
  }, 0);
  return Math.abs(twice) / 2;
}

/** What was on a floor that is gone moves to the first one, so nothing gets lost. */
export function setFloors(plan: HallPlan, floors: readonly string[]): HallPlan {
  const [first] = floors;
  const place = <Thing extends PlanThing>({ floor, ...thing }: Thing) =>
    ({
      ...thing,
      ...(floor && first
        ? { floor: floors.includes(floor) ? floor : first }
        : {}),
    }) as Thing;
  return {
    ...plan,
    floors: floors.length ? floors : undefined,
    parts: plan.parts.map(place),
    landmarks: plan.landmarks.map(place),
  };
}
