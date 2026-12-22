import type { Money } from '@marketplace/toolkit/money';
import type { Chance } from './chance';
import type { KitAttribute } from './kit-attributes';

const DAY = 86_400_000;
/** What "today" is in the examples. */
const EXAMPLES_FROM = Date.parse('2026-03-09T00:00:00Z');

/** A value for something a widget shows, or nothing: not everybody fills in everything. */
export function shownValue(
  { name, options, example }: KitAttribute,
  { price, today }: { readonly price: Money; readonly today: Date },
  chance: Chance,
): unknown {
  if (chance.happens(0.4)) return undefined;
  if (options?.length) return chance.pick(options);
  // What others ask for the same thing: a little less, or a little more.
  if (name === 'market-price')
    return Math.round(price.amount * (0.85 + chance.next() * 0.35));
  return aroundToday(example, today);
}

/** The same example with other days: as far from today as they were when it was written. */
export function aroundToday(value: unknown, today: Date): unknown {
  if (Array.isArray(value)) return value.map((one) => aroundToday(one, today));
  if (typeof value !== 'string') return value;
  const later = Math.floor((today.getTime() - EXAMPLES_FROM) / DAY) * DAY;
  return value.replace(/\b\d{4}-\d{2}-\d{2}\b/g, (day) =>
    new Date(Date.parse(day) + later).toISOString().slice(0, 10),
  );
}
