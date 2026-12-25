import { AnyThing } from '@marketplace/core/kinds/util';

interface Amount {
  readonly amount: number;
}

const isMoney = (value: unknown): value is Amount =>
  typeof value === 'object' && value !== null && 'amount' in value;

/** What stands in a field, also inside of another one: `attributes.condition`. */
export const fieldOf = (one: AnyThing, path: string): unknown =>
  path
    .split('.')
    .reduce(
      (value: unknown, name) =>
        (value as Readonly<Record<string, unknown>> | undefined)?.[name],
      one,
    );

/** The number in a field, or in several that are added up: `quantity + onOrder`. */
export const numberIn = (one: AnyThing, names: string): number =>
  names
    .split('+')
    .map((name) => fieldOf(one, name.trim()))
    .map((value) => (isMoney(value) ? value.amount : Number(value ?? 0)))
    .reduce((sum, value) => sum + (Number.isFinite(value) ? value : 0), 0);

/** Whether a field holds amounts of money, so adding it up gives one. */
export const isAboutMoney = (all: readonly AnyThing[], field: string) =>
  all.some((one) => isMoney(fieldOf(one, field)));

export const COMPARISONS = [
  'there',
  'missing',
  'the same',
  'less than',
  'at most',
  'at least',
  'more than',
] as const;

/** What a source can't look for by itself. */
export interface RecordCondition {
  /** A field, or several to add up: `quantity + onOrder`. */
  readonly name: string;
  readonly is: (typeof COMPARISONS)[number];
  /** A number, a word, another field, a part of one such as `0.8 target`, or `now`. */
  readonly than: string;
}

export function meets(
  one: AnyThing,
  { name, is, than }: RecordCondition,
): boolean {
  const value = fieldOf(one, name);
  const isThere = Array.isArray(value) ? value.length > 0 : Boolean(value);
  switch (is) {
    case 'there':
      return isThere;
    case 'missing':
      return !isThere;
    case 'the same':
      return String(value) === than;
    case 'less than':
      return compared(one, name, than) < 0;
    case 'at least':
      return compared(one, name, than) >= 0;
    case 'at most':
      return compared(one, name, than) <= 0;
    case 'more than':
      return compared(one, name, than) > 0;
  }
}

function compared(one: AnyThing, name: string, than: string): number {
  if (than === 'now') {
    return Date.parse(String(fieldOf(one, name))) - Date.now();
  }
  const [, part, field] = /^([\d.]*)\s*(.*)$/.exec(than) ?? [];
  const limit = (part ? Number(part) : 1) * (field ? numberIn(one, field) : 1);
  return numberIn(one, name) - limit;
}
