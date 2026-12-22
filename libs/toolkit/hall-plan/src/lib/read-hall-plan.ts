import type {
  HallLandmark,
  HallPart,
  HallPicture,
  HallPlan,
  HallPoint,
  HallRow,
  LandmarkKind,
  MarkedSeat,
  SeatMark,
} from './hall-plan';

/** Nobody builds a row like this. A plan with one would only make a page stand still. */
const MOST_SEATS = 500;
const MOST_ROWS = 200;

const MARKS: readonly SeatMark[] = [
  'blocked',
  'wheelchair',
  'companion',
  'limited-view',
];
const LANDMARKS: readonly LandmarkKind[] = [
  'stage',
  'screen',
  'pitch',
  'entrance',
  'exit',
  'bar',
  'stairs',
  'wall',
];

type Given = Readonly<Record<string, unknown>>;

/**
 * Reads a plan that came from outside. Parts that make no sense are left out, so the rest
 * of the hall can still be shown. `undefined` when it isn't a plan at all.
 */
export function readHallPlan(value: unknown): HallPlan | undefined {
  const given = record(value);
  if (!given) return undefined;
  const width = positive(given['width']);
  const depth = positive(given['depth']);
  if (!width || !depth || !Array.isArray(given['parts'])) return undefined;
  const floors = listOf(given['floors'], text);
  return {
    width,
    depth,
    ...(floors.length ? { floors } : {}),
    parts: listOf(given['parts'], readPart),
    landmarks: listOf(given['landmarks'], readLandmark),
  };
}

function readPart(value: unknown): HallPart | undefined {
  const given = record(value);
  const id = text(given?.['id']);
  const name = text(given?.['name']);
  const at = readPoint(given?.['at']);
  if (!given || !id || id.includes('/') || name === undefined || !at)
    return undefined;
  const basics = {
    id,
    name,
    at,
    ...some('angle', number(given['angle'])),
    ...some('floor', text(given['floor'])),
    ...some('view', readPicture(given['view'])),
  };
  const marks = listOf(given['marks'], readMark);
  switch (given['kind']) {
    case 'rows':
      return {
        ...basics,
        kind: 'rows',
        rows: listOf(given['rows'], readRow).slice(0, MOST_ROWS),
        ...some('seatGap', positive(given['seatGap'])),
        ...some('rowGap', positive(given['rowGap'])),
        ...some('curve', positive(given['curve'])),
      };
    case 'table': {
      const seats = count(given['seats']);
      if (!seats) return undefined;
      const shape = given['shape'] === 'long' ? 'long' : 'round';
      return {
        ...basics,
        kind: 'table',
        shape,
        seats,
        ...(marks.length ? { marks } : {}),
      };
    }
    case 'standing': {
      const outline = listOf(given['outline'], readPoint);
      const capacity = number(given['capacity']);
      if (outline.length < 3 || capacity === undefined || capacity < 0)
        return undefined;
      return {
        ...basics,
        kind: 'standing',
        outline,
        capacity: Math.floor(capacity),
      };
    }
    default:
      return undefined;
  }
}

function readRow(value: unknown): HallRow | undefined {
  const given = record(value);
  const name = text(given?.['name']);
  const seats = count(given?.['seats']);
  if (!given || !name || name.includes('/') || !seats) return undefined;
  const aisles = listOf(given['aisles'], count);
  const marks = listOf(given['marks'], readMark);
  return {
    name,
    seats,
    ...some('first', number(given['first'])),
    ...some('step', number(given['step'])),
    ...some('shift', number(given['shift'])),
    ...(aisles.length ? { aisles } : {}),
    ...(marks.length ? { marks } : {}),
  };
}

function readLandmark(value: unknown): HallLandmark | undefined {
  const given = record(value);
  const id = text(given?.['id']);
  const kind = LANDMARKS.find((one) => one === given?.['kind']);
  const at = readPoint(given?.['at']);
  const outline = listOf(given?.['outline'], readPoint);
  if (!given || !id || !kind || !at || outline.length < 2) return undefined;
  return {
    id,
    kind,
    at,
    outline,
    ...some('name', text(given['name'])),
    ...some('angle', number(given['angle'])),
    ...some('floor', text(given['floor'])),
  };
}

function readMark(value: unknown): MarkedSeat | undefined {
  const given = record(value);
  const seat = number(given?.['seat']);
  const mark = MARKS.find((one) => one === given?.['mark']);
  return seat === undefined || !mark ? undefined : { seat, mark };
}

function readPoint(value: unknown): HallPoint | undefined {
  const given = record(value);
  const x = number(given?.['x']);
  const y = number(given?.['y']);
  return x === undefined || y === undefined ? undefined : { x, y };
}

function readPicture(value: unknown): HallPicture | undefined {
  const given = record(value);
  const src = text(given?.['src']);
  const alt = text(given?.['alt']);
  const width = positive(given?.['width']);
  const height = positive(given?.['height']);
  return src && alt !== undefined && width && height
    ? { src, alt, width, height }
    : undefined;
}

const record = (value: unknown): Given | undefined =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Given)
    : undefined;
const text = (value: unknown) =>
  typeof value === 'string' ? value : undefined;
const number = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? value : undefined;
const positive = (value: unknown) => {
  const known = number(value);
  return known !== undefined && known > 0 ? known : undefined;
};
const count = (value: unknown) => {
  const known = positive(value);
  return known !== undefined && Number.isInteger(known) && known <= MOST_SEATS
    ? known
    : undefined;
};

function listOf<T>(value: unknown, read: (one: unknown) => T | undefined): T[] {
  return Array.isArray(value)
    ? value.map((one) => read(one)).filter((one) => one !== undefined)
    : [];
}

/** `{ angle: 90 }`, or nothing at all, so what is missing isn't there as `undefined`. */
function some<Name extends string, T>(
  name: Name,
  value: T | undefined,
): { readonly [key in Name]?: T } {
  return (value === undefined ? {} : { [name]: value }) as {
    [key in Name]?: T;
  };
}
