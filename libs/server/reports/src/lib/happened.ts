import { groupBy } from '@marketplace/toolkit/collections';
import { Part } from './report-parts';

/** One thing the market has a record of, such as an order or an answer. */
export interface Happened {
  readonly id: string;
  /** `2026-05-04` */
  readonly day: string;
  /** How much it adds, such as what an order cost. */
  readonly value: number;
  readonly who?: string;
  readonly seller?: Part;
  readonly listings?: readonly Part[];
  /** Where an order went. */
  readonly addressId?: string;
  /** What else the record itself says, such as the reason of a claim. */
  readonly parts?: Readonly<Record<string, Part>>;
}

/**
 * How many things become one number. `people` counts everybody once, however
 * often they came. `level` is how much there was at the end, as in a warehouse.
 */
export type Folding = 'sum' | 'average' | 'people' | 'level';

/** One number, and the same for each of the days. */
export interface Folded {
  readonly value: number;
  readonly days: readonly (number | null)[];
}

/**
 * @param days `null` for those nobody can know about yet
 * @param among how many shops it happened in, to say what one of them has
 */
export function fold(
  folding: Folding,
  happened: readonly Happened[],
  days: readonly (string | null)[],
  among = 1,
): Folded {
  const byDay = groupBy(happened, ({ day }) => day);
  const on = (day: string) => byDay.get(day) ?? [];
  const toNumber = (some: readonly Happened[]) =>
    folding === 'average'
      ? average(some)
      : toCents(amountOf(folding, some) / among);

  const known = days.filter((day) => day !== null);
  const counted = folding === 'level' ? known.slice(-1) : known;
  return {
    value: toNumber(counted.flatMap(on)) ?? 0,
    days: days.map((day) => (day === null ? null : toNumber(on(day)))),
  };
}

function amountOf(folding: Folding, happened: readonly Happened[]): number {
  if (folding === 'people') return new Set(happened.map(({ who }) => who)).size;
  return happened.reduce((sum, { value }) => sum + value, 0);
}

/** Nothing on a day without any. Zero stars would be a bad day. */
const average = (happened: readonly Happened[]) =>
  happened.length
    ? toCents(amountOf('average', happened) / happened.length)
    : null;

const toCents = (value: number) => Math.round(value * 100) / 100;
