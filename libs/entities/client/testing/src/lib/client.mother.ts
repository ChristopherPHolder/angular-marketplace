import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Client } from '@marketplace/entities/client/model';

/**
 * Believable clients, the same every time. Say only what the test is about:
 * `clientMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const clientMother = {
  build: (changes: Partial<Client> = {}): Client => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Client> = {}): readonly Client[] =>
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

function create(n: number): Client {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'trial', 'paused', 'ended'] as const, n),
    name: numbered(['Alder Group', 'Fennel & Finch', 'Lumen Trade'], n),
    logo: n % 4 === 3 ? undefined : drawing(n),
    contactName: pick(['Ada Field', 'Noor Vale'], n),
    contactEmail: pick(
      ['ada@mail.invalid', 'milo@mail.invalid', 'noor@mail.invalid'],
      n,
    ),
    country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
    package: pick(['starter', 'growth', 'enterprise'] as const, n),
    monthlyFee: euros(between(200, 9000, n)),
    markets: between(1, 9, n),
    usage: between(5, 110, n),
    signedAt: daysFromStart(between(-1200, 0, n)),
    renewsAt: daysFromStart(between(1, 360, n)),
  };
}
