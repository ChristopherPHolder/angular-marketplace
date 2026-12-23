import type {
  HallLandmark,
  HallPart,
  HallPlan,
  HallPoint,
  HallRow,
  MarkedSeat,
  RowsPart,
  SeatMark,
  TablePart,
} from './hall-plan';

export const SEAT_GAP = 0.55;
export const ROW_GAP = 0.9;
export const AISLE = 1.1;

/** A seat, and where it is. Room to stand has no places of its own, only a number of them. */
export interface HallPlace extends HallPoint {
  /** `A/8/14` in rows, `T4/3` at a table. Stays the same wherever the part is moved. */
  readonly id: string;
  readonly partId: string;
  readonly row?: string;
  readonly seat: number;
  readonly floor?: string;
  /** Where somebody looks who sits there, in degrees. 0 is up. */
  readonly angle: number;
  readonly mark?: SeatMark;
}

/** The names on a ticket. */
export interface PlaceName {
  readonly part: string;
  readonly row?: string;
  /** Missing where people stand. */
  readonly seat?: number;
}

/** Every seat in the hall, front to back and left to right within its part. */
export function placesOf({ parts }: HallPlan): readonly HallPlace[] {
  return parts.flatMap(placesIn);
}

export function placesIn(part: HallPart): readonly HallPlace[] {
  if (part.kind === 'standing') return [];
  const places = part.kind === 'rows' ? inRows(part) : aroundTable(part);
  const { at, angle = 0, floor } = part;
  return places.map((place) => ({
    ...place,
    ...turned(place, angle, at),
    angle: place.angle + angle,
    ...(floor === undefined ? {} : { floor }),
  }));
}

/** From the left. `step: -1` begins on the right. */
export function seatNumbers({ seats, first = 1, step = 1 }: HallRow): number[] {
  const numbers = Array.from(
    { length: seats },
    (_, index) => first + index * (Math.abs(step) || 1),
  );
  return step < 0 ? numbers.reverse() : numbers;
}

/** How many people fit, without the seats nobody can use. */
export function capacityOf(plan: HallPlan): number {
  return plan.parts.reduce((sum, part) => sum + capacityIn(part), 0);
}

export function capacityIn(part: HallPart): number {
  return part.kind === 'standing'
    ? part.capacity
    : placesIn(part).filter(({ mark }) => mark !== 'blocked').length;
}

/** What to write on a ticket. `undefined` for a place this hall doesn't have. */
export function placeName(plan: HallPlan, id: string): PlaceName | undefined {
  const [partId, ...rest] = id.split('/');
  const part = plan.parts.find((one) => one.id === partId);
  if (!part) return undefined;
  if (part.kind === 'standing') return { part: part.name };
  if (!rest.length) return { part: part.name };
  if (part.kind === 'rows' && rest.length === 1) {
    const row = part.rows.find(({ name }) => name === rest[0]);
    return row && { part: part.name, row: row.name };
  }
  const place = placesIn(part).find((one) => one.id === id);
  if (!place) return undefined;
  const { row, seat } = place;
  return { part: part.name, ...(row === undefined ? {} : { row }), seat };
}

/** The corners of an area or a landmark, where they are in the hall. */
export function cornersOf({
  at,
  angle = 0,
  outline,
}: Pick<HallLandmark, 'at' | 'angle' | 'outline'>): readonly HallPoint[] {
  return outline.map((corner) => turned(corner, angle, at));
}

/** Where everybody looks. A stage comes before a screen, and a pitch last. */
export function stageOf({
  landmarks,
}: Pick<HallPlan, 'landmarks'>):
  | { readonly landmark: HallLandmark; readonly middle: HallPoint }
  | undefined {
  const landmark = ['stage', 'screen', 'pitch']
    .map((kind) => landmarks.find((one) => one.kind === kind))
    .find((one) => one !== undefined);
  if (!landmark) return undefined;
  const corners = cornersOf(landmark);
  return {
    landmark,
    middle: {
      x: average(corners.map(({ x }) => x)),
      y: average(corners.map(({ y }) => y)),
    },
  };
}

/** How far the stage is, in meters, and how far to its side one sits, in degrees. */
export function sightOf(
  plan: HallPlan,
  from: HallPoint,
): { readonly distance: number; readonly angle: number } | undefined {
  const found = stageOf(plan);
  if (!found) return undefined;
  const { landmark: stage, middle } = found;
  // As if the stage looked down, whichever way it was turned.
  const seen = turned(
    { x: from.x - middle.x, y: from.y - middle.y },
    -(stage.angle ?? 0),
  );
  return {
    distance: Math.hypot(seen.x, seen.y),
    angle: Math.abs((Math.atan2(seen.x, seen.y) * 180) / Math.PI),
  };
}

/** The smallest rectangle around a part, with room for the people in it. */
export function boundsOfPart(part: HallPart): {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
} {
  const points = part.kind === 'standing' ? cornersOf(part) : placesIn(part);
  const around = points.length ? points : [part.at];
  const margin = part.kind === 'standing' ? 0 : SEAT_GAP / 2;
  const xs = around.map(({ x }) => x);
  const ys = around.map(({ y }) => y);
  const x = Math.min(...xs) - margin;
  const y = Math.min(...ys) - margin;
  return {
    x,
    y,
    width: Math.max(...xs) + margin - x,
    height: Math.max(...ys) + margin - y,
  };
}

function inRows({
  id,
  rows,
  seatGap = SEAT_GAP,
  rowGap = ROW_GAP,
  curve = 0,
}: RowsPart): HallPlace[] {
  return rows.flatMap((row, index) => {
    const back = index * rowGap;
    const offsets = offsetsIn(row, seatGap);
    const radius = curve + back;
    return seatNumbers(row).map((seat, position) => {
      const along = offsets[position] + (row.shift ?? 0);
      // Rows further back are longer circles around the same point.
      const bend = curve > 0 ? along / radius : 0;
      const at = bend
        ? { x: radius * Math.sin(bend), y: radius * Math.cos(bend) - curve }
        : { x: along, y: back };
      return {
        ...at,
        ...markOf(row.marks, seat),
        id: `${id}/${row.name}/${seat}`,
        partId: id,
        row: row.name,
        seat,
        angle: (-bend * 180) / Math.PI,
      };
    });
  });
}

/** How far each seat is from the middle of its row. */
function offsetsIn({ seats, aisles = [] }: HallRow, gap: number): number[] {
  const offsets = Array.from(
    { length: seats },
    (_, index) =>
      index * gap + aisles.filter((after) => after <= index).length * AISLE,
  );
  const middle = (offsets.at(-1) ?? 0) / 2;
  return offsets.map((offset) => offset - middle);
}

function aroundTable({ id, shape, seats, marks }: TablePart): HallPlace[] {
  const { length, radius } = tableSize({ shape, seats });
  return Array.from({ length: seats }, (_, index) => {
    const seat = index + 1;
    const basics = {
      ...markOf(marks, seat),
      id: `${id}/${seat}`,
      partId: id,
      seat,
    };
    if (shape === 'round') {
      const turn = (index / seats) * 2 * Math.PI;
      const from = radius + 0.3;
      return {
        ...basics,
        x: from * Math.sin(turn),
        y: -from * Math.cos(turn),
        angle: (turn * 180) / Math.PI + 180,
      };
    }
    const above = Math.ceil(seats / 2);
    const isAbove = index < above;
    const inLine = isAbove ? above : seats - above;
    const position = isAbove ? index : index - above;
    return {
      ...basics,
      x: ((position + 0.5) / inLine - 0.5) * length,
      y: (isAbove ? -1 : 1) * (radius + 0.3),
      angle: isAbove ? 180 : 0,
    };
  });
}

/** A round table has a radius. A long one has a length, and half its width as the radius. */
export function tableSize({
  shape,
  seats,
}: Pick<TablePart, 'shape' | 'seats'>): {
  readonly length: number;
  readonly radius: number;
} {
  if (shape === 'long') {
    return { length: Math.max(1, Math.ceil(seats / 2) * 0.6), radius: 0.4 };
  }
  const radius = Math.max(0.4, (seats * 0.6) / (2 * Math.PI) - 0.3);
  return { length: radius * 2, radius };
}

function markOf(
  marks: readonly MarkedSeat[] = [],
  seat: number,
): { readonly mark?: SeatMark } {
  const mark = marks.find((one) => one.seat === seat)?.mark;
  return mark ? { mark } : {};
}

function turned(
  { x, y }: HallPoint,
  degrees: number,
  at: HallPoint = { x: 0, y: 0 },
): HallPoint {
  const turn = (degrees * Math.PI) / 180;
  return {
    x: at.x + x * Math.cos(turn) - y * Math.sin(turn),
    y: at.y + x * Math.sin(turn) + y * Math.cos(turn),
  };
}

const average = (numbers: readonly number[]) =>
  numbers.reduce((sum, one) => sum + one, 0) / (numbers.length || 1);
