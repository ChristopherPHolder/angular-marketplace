import type { Money } from '@marketplace/toolkit/money';
import { draw } from './artwork';
import type { Chance } from './chance';
import type { Motif } from './goods';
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

/**
 * What a kit asks for, as one of its examples. Examples are written so that all
 * first ones fit together, all second ones and so on.
 *
 * @param which of them this listing has, from 0
 */
export function exampleValue(
  { example, others = [] }: KitAttribute,
  which: number,
  { currency, today }: { readonly currency: string; readonly today: Date },
): unknown {
  const all = [example, ...others];
  const value = all[which % all.length];
  return isMoney(value) ? { ...value, currency } : aroundToday(value, today);
}

const isMoney = (value: unknown): value is Money =>
  typeof value === 'object' && value !== null && 'amount' in value;

/**
 * The same example with other days: as far from today as they were when it was written.
 * `drawn:boat:200:0` becomes the address of a drawing: a motif, its hue and the view.
 */
export function aroundToday(value: unknown, today: Date): unknown {
  if (Array.isArray(value)) return value.map((one) => aroundToday(one, today));
  if (typeof value !== 'string') return value;
  const later = Math.floor((today.getTime() - EXAMPLES_FROM) / DAY) * DAY;
  return value
    .replace(/\b\d{4}-\d{2}-\d{2}\b/g, (day) =>
      new Date(Date.parse(day) + later).toISOString().slice(0, 10),
    )
    .replace(
      /^drawn:(\w+):(\d+):(\d+)/,
      (_, motif: Motif, hue: string, view: string) =>
        draw({ motif, hue: Number(hue), view: Number(view), alt: '' }).src,
    );
}
