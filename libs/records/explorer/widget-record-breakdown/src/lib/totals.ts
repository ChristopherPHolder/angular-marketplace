import { AnyRecord, fieldOf } from '@marketplace/records/parts/util';

/** What the records of one group come to. */
export interface Total {
  readonly group: string;
  readonly value: number;
}

interface Amount {
  readonly amount: number;
}

const isMoney = (value: unknown): value is Amount =>
  typeof value === 'object' && value !== null && 'amount' in value;

/** Whether adding up this field gives an amount of money. */
export const isAboutMoney = (
  records: readonly AnyRecord[],
  field: string,
): boolean => records.some((one) => isMoney(fieldOf(one, field)));

/**
 * Group by group, the largest first.
 *
 * @param by the field that makes the groups
 * @param sum the field that is added up. Without one they are counted
 */
export function totalsOf(
  records: readonly AnyRecord[],
  by: string,
  sum: string,
): readonly Total[] {
  const totals = new Map<string, number>();
  for (const one of records) {
    const group = String(fieldOf(one, by) ?? '–');
    const value = sum ? numberIn(fieldOf(one, sum)) : 1;
    totals.set(group, (totals.get(group) ?? 0) + value);
  }
  return [...totals]
    .map(([group, value]) => ({ group, value }))
    .toSorted((one, other) => other.value - one.value);
}

function numberIn(value: unknown): number {
  if (isMoney(value)) return value.amount;
  return typeof value === 'number' ? value : 0;
}
