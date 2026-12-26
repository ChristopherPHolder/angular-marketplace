import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Chance, World, makeWorld } from '@marketplace/sources/made-up/world';
import type { Money } from '@marketplace/toolkit/money';

/** One market, as the demo tells it. */
export interface Book {
  readonly world: World;
  readonly chance: Chance;
  /** So many days from now, or before now. */
  readonly at: (days: number) => string;
  readonly money: (amount: number) => Money;
}

/**
 * One for each list, with a chance of its own. So what is in a list doesn't depend on
 * which one somebody asks for first, or on when that is.
 */
export type Books = (list: string, now?: Date) => Book;

/**
 * The same people, listings and orders as in the rest of the demo, so what a provider
 * says is about them. With `hasOwnGoods`, it has listings nobody else has.
 */
export function openBooks(
  market: MarketConfiguration,
  provider: string,
  firstDay: Date,
  hasOwnGoods = false,
): Books {
  const own = `${market.market}/${provider}`;
  const world = makeWorld(
    hasOwnGoods ? { ...market, market: own } : market,
    firstDay,
  );
  return (list, now = firstDay) => ({
    world,
    chance: new Chance(`${own}/${list}`),
    at: (days) => new Date(now.getTime() + days * 86_400_000).toISOString(),
    money: (amount) => ({
      amount: Math.round(amount * 100) / 100,
      currency: market.currency,
    }),
  });
}

/** `12` for `demo:12` */
export const ownNumber = (id: string): string => id.replace('demo:', '');
/** `12` for `prod_12` */
export const numberIn = (id: string): string => id.replace(/\D/g, '');

/** They write `null` where nothing is known. */
export function optional<T, R>(
  value: T | undefined,
  write: (value: T) => R,
): R | null {
  return value === undefined ? null : write(value);
}
