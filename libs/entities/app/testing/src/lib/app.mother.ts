import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { App } from '@marketplace/entities/app/model';

/**
 * Believable apps, the same every time. Say only what the test is about:
 * `appMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const appMother = {
  build: (changes: Partial<App> = {}): App => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<App> = {}): readonly App[] =>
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

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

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

function create(n: number): App {
  return {
    id: `demo:${n + 1}`,
    status: pick(['live', 'draft', 'review', 'rejected', 'paused'] as const, n),
    name: numbered(
      ['Parcel Pilot', 'Ledger Link', 'Review Radar', 'Stock Sense'],
      n,
    ),
    summary: pick(
      [
        'Labels for every carrier in one go',
        'Your sales in your books',
        'Answers reviews in time',
      ],
      n,
    ),
    description: pick(
      [
        'It prints a label as soon as an order is paid.',
        'Every evening it sends the day to your ledger.',
      ],
      n,
    ),
    logo: n % 4 === 3 ? undefined : drawing(n),
    pictures: Array.from({ length: 2 }, (_, index) => drawing(n + index)),
    category: pick(
      [
        'shipping',
        'accounting',
        'marketing',
        'support',
        'stock',
        'design',
      ] as const,
      n,
    ),
    developerId: `demo:${(n % 7) + 1}`,
    developerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    permissions: someOf(['listings.read', 'orders.read', 'orders.write'], n),
    pricing: pick(['free', 'monthly', 'usage'] as const, n),
    price: n % 4 === 3 ? undefined : euros(between(5, 90, n)),
    website:
      n % 4 === 3 ? undefined : pick(['https://parcel-pilot.invalid'], n),
    privacyAddress:
      n % 4 === 3
        ? undefined
        : pick(['https://parcel-pilot.invalid/privacy'], n),
    supportEmail: pick(
      ['help@parcel-pilot.invalid', 'help@ledger-link.invalid'],
      n,
    ),
    places: someOf(['An order', 'A listing', 'The menu'], n),
    version: between(1, 9, n),
    versions: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      number: between(1, 9, n),
      note: pick(['The first one', 'Faster', 'Works with returns'], n),
      permissions: someOf(['listings.read', 'orders.read', 'orders.write'], n),
      publishedAt: daysFromStart(between(-300, 0, n)),
    })),
    installs: between(0, 4000, n),
    rating: between(3, 5, n, 1),
    reviews: between(0, 300, n),
    reviewNote:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Say why it needs to change orders.',
              'The privacy notice can’t be opened.',
            ],
            n,
          ),
    updatedAt: daysFromStart(between(-120, 0, n)),
  };
}
