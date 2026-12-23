import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Asset } from '@marketplace/entities/asset/model';

/**
 * Believable things to lend, the same every time. Say only what the test is about:
 * `assetMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const assetMother = {
  build: (changes: Partial<Asset> = {}): Asset => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Asset> = {}): readonly Asset[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): Asset {
  return {
    id: `demo:${n + 1}`,
    status: pick(['available', 'out', 'workshop', 'retired'] as const, n),
    name: numbered(['Hammer drill', 'Projector', 'Party tent'], n),
    tag: pick(['AS-101', 'AS-102', 'AS-103'], n),
    kind: pick(['tool', 'transport', 'event', 'home'] as const, n),
    storeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    storeName:
      n % 4 === 3
        ? undefined
        : pick(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
    picture: n % 4 === 3 ? undefined : drawing(n),
    dayRate: euros(between(5, 60, n)),
    deposit: euros(between(60, 300, n)),
    condition: pick(['new', 'good', 'worn'] as const, n),
    serviceDueAt: n % 4 === 3 ? undefined : daysFromStart(between(-20, 200, n)),
  };
}
