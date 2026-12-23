import type { HallRow, RowsPart } from '@marketplace/toolkit/hall-plan';

/** How rows are called, from the front to the back. */
export type RowNaming = 'numbers' | 'letters';

/** Which seat has the number 1, and what comes after it. */
export type SeatNumbering = 'from-left' | 'from-right' | 'odd' | 'even';

/** What somebody says about a block of rows, instead of about every single one. */
export interface RowShape {
  readonly rows: number;
  /** In the front row. */
  readonly seats: number;
  /** How many more seats each row further back has. */
  readonly growth: number;
  readonly naming: RowNaming;
  readonly firstName: string;
  readonly numbering: SeatNumbering;
  /** Every other row stands half a seat aside, so people see between two heads. */
  readonly isStaggered: boolean;
  readonly aisles: readonly number[];
}

export const MOST_ROWS = 80;
export const MOST_SEATS = 120;
const NUMBERINGS: Readonly<
  Record<SeatNumbering, { readonly first: number; readonly step: number }>
> = {
  'from-left': { first: 1, step: 1 },
  'from-right': { first: 1, step: -1 },
  odd: { first: 1, step: 2 },
  even: { first: 2, step: 2 },
};
/** They look like 1 and 0 on a ticket. */
const UNCLEAR = ['I', 'O'];

export function rowsFor(
  shape: RowShape,
  before: readonly HallRow[] = [],
  seatGap = 0.55,
): readonly HallRow[] {
  const names = rowNames(shape);
  return names.map((name, index) => {
    const seats = clamp(
      Math.round(shape.seats + index * shape.growth),
      1,
      MOST_SEATS,
    );
    const known = before.find((row) => row.name === name);
    const aisles = shape.aisles.filter((after) => after < seats);
    const numbers = NUMBERINGS[shape.numbering];
    const last = numbers.first + (seats - 1) * Math.abs(numbers.step);
    const marks = known?.marks?.filter(({ seat }) => seat <= last);
    return {
      name,
      seats,
      ...(numbers.first === 1 ? {} : { first: numbers.first }),
      ...(numbers.step === 1 ? {} : { step: numbers.step }),
      ...(shape.isStaggered && index % 2 ? { shift: seatGap / 2 } : {}),
      ...(aisles.length ? { aisles } : {}),
      // Who marked a seat meant that seat, however the block around it changes.
      ...(marks?.length ? { marks } : {}),
    };
  });
}

/** What the rows that are there have in common. Exceptions in single rows get lost. */
export function shapeOf({ rows }: Pick<RowsPart, 'rows'>): RowShape {
  const [front] = rows;
  const back = rows[rows.length - 1];
  const step = front?.step ?? 1;
  return {
    rows: rows.length,
    seats: front?.seats ?? 1,
    growth:
      rows.length > 1
        ? round((back.seats - front.seats) / (rows.length - 1))
        : 0,
    naming: /^\d+$/.test(front?.name ?? '1') ? 'numbers' : 'letters',
    firstName: front?.name ?? '1',
    numbering:
      step === 2
        ? front?.first === 2
          ? 'even'
          : 'odd'
        : step < 0
          ? 'from-right'
          : 'from-left',
    isStaggered: Boolean(rows[1]?.shift),
    aisles: rows.reduce<readonly number[]>(
      (most, { aisles = [] }) => (aisles.length > most.length ? aisles : most),
      [],
    ),
  };
}

/** `A` to `Z` without the unclear ones, then `AA`, `AB`. Numbers simply go on. */
export function rowNames({
  rows,
  naming,
  firstName,
}: Pick<RowShape, 'rows' | 'naming' | 'firstName'>): readonly string[] {
  const count = clamp(Math.round(rows), 1, MOST_ROWS);
  if (naming === 'numbers') {
    const first = Number.parseInt(firstName, 10) || 1;
    return Array.from({ length: count }, (_, index) => `${first + index}`);
  }
  const letters = Array.from({ length: 26 }, (_, index) =>
    String.fromCharCode(65 + index),
  ).filter((letter) => !UNCLEAR.includes(letter));
  const all = [
    ...letters,
    ...letters.flatMap((one) => letters.map((other) => one + other)),
  ];
  const start = Math.max(0, all.indexOf(firstName.trim().toUpperCase()));
  return all.slice(start, start + count);
}

const clamp = (value: number, least: number, most: number) =>
  Math.min(most, Math.max(least, value || least));
const round = (value: number) => Math.round(value * 100) / 100;
