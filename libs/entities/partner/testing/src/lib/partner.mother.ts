import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Partner } from '@marketplace/entities/partner/model';

/**
 * Believable partners, the same every time. Say only what the test is about:
 * `partnerMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const partnerMother = {
  build: (changes: Partial<Partner> = {}): Partner => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Partner> = {}): readonly Partner[] =>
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

function create(n: number): Partner {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['active', 'applied', 'paused', 'declined', 'ended'] as const,
      n,
    ),
    name: numbered(['Lantern Studio', 'Wexley Connect'], n),
    logo: n % 4 === 3 ? undefined : drawing(n),
    kind: pick(['affiliate', 'creator', 'agency', 'technology'] as const, n),
    level: pick(['registered', 'silver', 'gold'] as const, n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    email:
      n % 4 === 3
        ? undefined
        : pick(
            ['ada@mail.invalid', 'milo@mail.invalid', 'noor@mail.invalid'],
            n,
          ),
    website: n % 4 === 3 ? undefined : pick(['lantern.invalid'], n),
    city: pick(
      [
        'Eastmere',
        'Northfield',
        'Lindenau',
        'Port Alder',
        'Westbrook',
        'Rivermouth',
        'Hollowdale',
        'Saint Orla',
      ],
      n,
    ),
    country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
    about: pick(['Eight people who set up shops and stay until it runs.'], n),
    commission: n % 4 === 3 ? undefined : between(2, 12, n),
    orders: n % 4 === 3 ? undefined : between(0, 240, n),
    earned: n % 4 === 3 ? undefined : euros(between(0, 1900, n)),
    paid: n % 4 === 3 ? undefined : euros(between(0, 1500, n)),
    joinedAt: daysFromStart(between(-900, 0, n)),
  };
}
