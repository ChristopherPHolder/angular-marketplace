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

/** The same people, listings and orders as in the rest of the demo, so what is said here is about them. */
export function openBook(market: MarketConfiguration, now: Date): Book {
  return {
    world: makeWorld(market, now),
    chance: new Chance(`${market.market}/shipping-provider`),
    at: (days) => new Date(now.getTime() + days * 86_400_000).toISOString(),
    money: (amount) => ({
      amount: Math.round(amount * 100) / 100,
      currency: market.currency,
    }),
  };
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
