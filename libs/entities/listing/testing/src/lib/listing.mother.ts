import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Listing } from '@marketplace/entities/listing/model';

/**
 * Believable listings, the same every time. Say only what the test is about:
 * `listingMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const listingMother = {
  build: (changes: Partial<Listing> = {}): Listing => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Listing> = {}): readonly Listing[] =>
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

function create(n: number): Listing {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'live',
        'draft',
        'review',
        'reserved',
        'paused',
        'sold',
        'expired',
        'rejected',
      ] as const,
      n,
    ),
    type: pick(['item'], n),
    title: numbered(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    description:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'In very good condition and used with care. Everything shown is included.',
              'Barely used. We are moving and it has to find a new home.',
              'Checked by us and ready to go. Ask anything you want to know.',
            ],
            n,
          ),
    price: euros(between(20, 900, n)),
    previousPrice: n % 4 === 3 ? undefined : euros(between(900, 1300, n)),
    per: pick(
      ['once', 'hour', 'night', 'week', 'month', 'year', 'kilogram'] as const,
      n,
    ),
    saleMode: pick(
      [
        'fixed-price',
        'offers',
        'auction',
        'rental',
        'booking',
        'contact',
      ] as const,
      n,
    ),
    sellerId: `demo:${(n % 7) + 1}`,
    sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
    categoryId: `demo:${(n % 7) + 1}`,
    categoryName: pick(
      ['New in', 'Nearly new', 'Under repair', 'Rare finds'],
      n,
    ),
    attributes: {
      color: pick(['Red', 'Blue', 'Green'], n),
      size: between(1, 60, n),
    },
    pictures: Array.from({ length: 3 }, (_, index) => drawing(n + index)),
    videoAddress: n % 4 === 3 ? undefined : pick(['/media/tour.mp4'], n),
    location: {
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
      coordinates: { latitude: 40 + n / 100, longitude: -30 - n / 100 },
    },
    quantity: between(1, 12, n),
    rating: n % 4 === 3 ? undefined : between(3, 5, n, 1),
    reviews: between(0, 120, n),
    views: between(4, 6000, n),
    favorites: between(0, 300, n),
    bids: between(0, 24, n),
    endsAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 12, n)),
    sponsored: n % 3 === 0,
    publishedAt: daysFromStart(between(-120, 0, n)),
  };
}
