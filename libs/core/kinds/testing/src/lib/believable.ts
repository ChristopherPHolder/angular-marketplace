import type { Picture } from '@marketplace/core/media/util';
import type { Money } from '@marketplace/toolkit/money';

/** Makes things of one kind for tests, the same ones every time. */
export interface Mother<T> {
  /** One of them. Say only what the test is about: `build({ id: 'demo:7' })`. */
  build(changes?: Partial<T>): T;
  /** Several, every one of them different. */
  list(count: number, changes?: Partial<T>): readonly T[];
}

/** `export const orderMother = motherOf<Order>((n) => ({ id: `demo:${n + 1}`, … }));` */
export const motherOf = <T>(create: (n: number) => T): Mother<T> => ({
  build: (changes) => ({ ...create(0), ...changes }),
  list: (count, changes) =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
});

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

export const daysFromStart = (days: number): string =>
  new Date(START + days * 86_400_000).toISOString();

export const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every other one of them. */
export const someOf = (all: readonly string[], n: number): readonly string[] =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
export const numbered = (all: readonly string[], n: number): string =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
export const between = (
  low: number,
  high: number,
  n: number,
  digits = 0,
): number =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

export const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

/** Two shapes, so nothing has to be loaded. */
export const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});
