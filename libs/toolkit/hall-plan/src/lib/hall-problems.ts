import { boundsOfPart, placesOf } from './hall-places';
import type { HallPart, HallPlan } from './hall-plan';

/** Closer than this, two people would sit on each other. */
const TOO_CLOSE = 0.4;

export type HallProblemKind =
  | 'same-part'
  | 'same-row'
  | 'outside'
  | 'too-close'
  | 'wheelchair-alone'
  | 'no-stage';

export interface HallProblem {
  readonly kind: HallProblemKind;
  /** The part to look at. Missing when it is about the whole hall. */
  readonly partId?: string;
  readonly row?: string;
  /** The part it is too close to. */
  readonly otherId?: string;
  /** Nothing can be sold with it. The others are only worth a look. */
  readonly isSerious: boolean;
}

/** What somebody should look at before the first ticket is sold. */
export function hallProblems(plan: HallPlan): readonly HallProblem[] {
  return [
    ...sameNames(plan),
    ...outside(plan),
    ...tooClose(plan),
    ...alone(plan),
    ...(plan.landmarks.some(({ kind }) =>
      ['stage', 'screen', 'pitch'].includes(kind),
    )
      ? []
      : [{ kind: 'no-stage' as const, isSerious: false }]),
  ];
}

/** Two seats with the same name would be sold as one. */
function sameNames({ parts }: HallPlan): HallProblem[] {
  const twice = (names: readonly string[]) => [
    ...new Set(names.filter((name, index) => names.indexOf(name) !== index)),
  ];
  return [
    ...twice(parts.map(({ id }) => id)).map((partId) => ({
      kind: 'same-part' as const,
      partId,
      isSerious: true,
    })),
    ...parts.flatMap((part) =>
      part.kind === 'rows'
        ? twice(part.rows.map(({ name }) => name)).map((row) => ({
            kind: 'same-row' as const,
            partId: part.id,
            row,
            isSerious: true,
          }))
        : [],
    ),
  ];
}

function outside({ parts, width, depth }: HallPlan): HallProblem[] {
  const isOutside = (part: HallPart) => {
    const { x, y, width: w, height: h } = boundsOfPart(part);
    return x < 0 || y < 0 || x + w > width || y + h > depth;
  };
  return parts
    .filter(isOutside)
    .map(({ id }) => ({ kind: 'outside', partId: id, isSerious: false }));
}

/** Compares each seat only with those in the squares around it. */
function tooClose(plan: HallPlan): HallProblem[] {
  const places = placesOf(plan);
  const squareOf = (x: number, y: number) =>
    `${Math.floor(x)} ${Math.floor(y)}`;
  const squares = new Map<string, (typeof places)[number][]>();
  const found = new Map<string, HallProblem>();
  for (const place of places) {
    for (const x of [place.x - 1, place.x, place.x + 1]) {
      for (const y of [place.y - 1, place.y, place.y + 1]) {
        for (const other of squares.get(squareOf(x, y)) ?? []) {
          if (other.floor !== place.floor) continue;
          if (Math.hypot(other.x - place.x, other.y - place.y) >= TOO_CLOSE)
            continue;
          found.set(`${other.partId} ${place.partId}`, {
            kind: 'too-close',
            partId: place.partId,
            ...(other.partId === place.partId ? {} : { otherId: other.partId }),
            isSerious: false,
          });
        }
      }
    }
    const square = squareOf(place.x, place.y);
    squares.set(square, [...(squares.get(square) ?? []), place]);
  }
  return [...found.values()];
}

/** Somebody in a wheelchair wants to sit next to whoever they came with. */
function alone({ parts }: HallPlan): HallProblem[] {
  return parts.flatMap((part) =>
    part.kind === 'rows'
      ? part.rows
          .filter(({ marks = [] }) => {
            const has = (mark: string) =>
              marks.some((one) => one.mark === mark);
            return has('wheelchair') && !has('companion');
          })
          .map(({ name }) => ({
            kind: 'wheelchair-alone' as const,
            partId: part.id,
            row: name,
            isSerious: false,
          }))
      : [],
  );
}
