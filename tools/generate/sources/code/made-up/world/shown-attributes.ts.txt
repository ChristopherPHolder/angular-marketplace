import type { Money } from '@marketplace/toolkit/money';
import { draw } from './artwork';
import type { Chance } from './chance';
import { Goods, Motif, roundPrice } from './goods';
import type { SaidAnywhere } from './said-anywhere';

const DAY = 86_400_000;
/** What "today" is in the examples. */
const EXAMPLES_FROM = Date.parse('2026-03-09T00:00:00Z');

const MACHINES: readonly Motif[] = [
  'car',
  'truck',
  'boat',
  'plane',
  'bicycle',
  'appliance',
  'tool',
  'gear',
  'phone',
  'screen',
  'camera',
  'speaker',
  'watch',
];
const HANDED_ON: readonly Motif[] = [
  'car',
  'truck',
  'boat',
  'plane',
  'bicycle',
  'camera',
  'watch',
  'bag',
];
const EATEN: readonly Motif[] = ['plate', 'bottle'];
/** Bread has no service history, and a house isn't delivered. Whatever isn't here fits everything. */
const FITS: Readonly<Record<string, (goods: Goods) => boolean>> = {
  documents: ({ motif }) => MACHINES.includes(motif),
  'service-history': ({ motif, per }) =>
    MACHINES.includes(motif) && per === 'once',
  checks: ({ motif }) => MACHINES.includes(motif),
  ownership: ({ motif, per }) => HANDED_ON.includes(motif) && per === 'once',
  condition: ({ nature, motif }) =>
    nature === 'thing' && !EATEN.includes(motif),
  'viewing-times': ({ nature, motif }) =>
    nature !== 'service' && !EATEN.includes(motif),
  'delivers-to': ({ nature }) => nature === 'thing',
  'around-here': ({ nature, motif }) =>
    nature === 'place' || motif === 'ticket',
  'taken-days': ({ per }) =>
    per === 'night' || per === 'week' || per === 'hour',
};
/** Whether this can be said about such goods at all. */
export const fits = (name: string, goods: Goods): boolean =>
  FITS[name]?.(goods) ?? true;

/** A value for something a widget shows, or nothing: not everybody fills in everything. */
export function shownValue(
  { name, options, example }: SaidAnywhere,
  { price, today }: { readonly price: Money; readonly today: Date },
  chance: Chance,
): unknown {
  if (chance.happens(0.4)) return undefined;
  if (options?.length) return chance.pick(options);
  // What others ask for the same thing: a little less, or a little more.
  if (name === 'market-price')
    return Math.round(price.amount * (0.85 + chance.next() * 0.35));
  if (name === 'price-history') return upTo(price.amount, example);
  return aroundToday(example, today);
}

/** The same ups and downs, for something that costs this much today. */
function upTo(amount: number, example: unknown): unknown {
  if (!Array.isArray(example)) return example;
  const rows = example.map((row: string) => row.split(' | '));
  const last = Number(rows.at(-1)?.[1]);
  return rows.map(([month, price], index) => {
    const then =
      index === rows.length - 1
        ? amount
        : roundPrice((Number(price) / last) * amount);
    return `${month} | ${then}`;
  });
}

/**
 * What a listing of this kind says, as one of its examples: in the money of the
 * market, below its own price, and with days around today.
 *
 * @param which of them this listing has, from 0
 */
export function exampleValue(
  examples: readonly unknown[],
  which: number,
  { price, today }: { readonly price: Money; readonly today: Date },
): unknown {
  const value = examples[which % examples.length];
  if (isMoney(value)) return { ...value, currency: price.currency };
  return aroundToday(
    isShare(value) ? value.map(lessThan(price)) : value,
    today,
  );
}

/** `10 | -12%`: what they cost for whoever takes 10, by the price of this one. */
const SHARE = /-(\d+)%$/;
const isShare = (value: unknown): value is readonly string[] =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.every((one) => SHARE.test(one));
const lessThan =
  ({ amount }: Money) =>
  (written: string) =>
    written.replace(SHARE, (_, percent) =>
      ((amount * (100 - Number(percent))) / 100).toFixed(2),
    );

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
