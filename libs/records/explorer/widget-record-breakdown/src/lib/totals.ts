import { AnyThing } from '@marketplace/core/kinds/util';
import { fieldOf, numberIn } from '@marketplace/records/parts/util';

/** What the records of one group come to. */
export interface Total {
  readonly group: string;
  readonly value: number;
}

/**
 * Group by group, in the order they come.
 *
 * @param by the field that makes the groups
 * @param sum the field that is added up. Without one they are counted
 */
export function totalsOf(
  records: readonly AnyThing[],
  by: string,
  sum: string,
): readonly Total[] {
  const totals = new Map<string, number>();
  for (const one of records) {
    const group = String(fieldOf(one, by) ?? '–');
    const value = sum ? numberIn(one, sum) : 1;
    totals.set(group, (totals.get(group) ?? 0) + value);
  }
  return [...totals].map(([group, value]) => ({ group, value }));
}

export const largestFirst = (totals: readonly Total[]): readonly Total[] =>
  totals.toSorted((one, other) => other.value - one.value);
