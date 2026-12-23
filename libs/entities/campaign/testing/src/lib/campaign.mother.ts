import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Campaign } from '@marketplace/entities/campaign/model';

/**
 * Believable campaigns, the same every time. Say only what the test is about:
 * `campaignMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const campaignMother = {
  build: (changes: Partial<Campaign> = {}): Campaign => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Campaign> = {}): readonly Campaign[] =>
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

function create(n: number): Campaign {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['running', 'draft', 'review', 'paused', 'rejected', 'ended'] as const,
      n,
    ),
    name: numbered(['Autumn push', 'New arrivals', 'Bring them back'], n),
    advertiserId: `demo:${(n % 7) + 1}`,
    advertiserName: pick(
      ['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'],
      n,
    ),
    goal: pick(['views', 'sales', 'messages', 'awareness'] as const, n),
    placement: pick(
      ['search-results', 'home', 'listing-page', 'email'] as const,
      n,
    ),
    listingIds: Array.from(
      { length: 3 },
      (_, index) => `demo:${n + index + 1}`,
    ),
    promotionId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    promotionName:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Welcome present',
              'Spring clearance',
              'Free delivery week',
              'For regulars',
            ],
            n,
          ),
    picture: n % 4 === 3 ? undefined : drawing(n),
    audience: pick(
      ['Everyone nearby', 'People who looked before', 'New members'],
      n,
    ),
    budget: n % 4 === 3 ? undefined : euros(between(50, 3000, n)),
    spent: n % 4 === 3 ? undefined : euros(between(0, 50, n)),
    impressions: n % 4 === 3 ? undefined : between(100, 90000, n),
    clicks: n % 4 === 3 ? undefined : between(2, 2500, n),
    sales: n % 4 === 3 ? undefined : between(0, 80, n),
    startsAt: daysFromStart(between(-60, 10, n)),
    endsAt: n % 4 === 3 ? undefined : daysFromStart(between(11, 60, n)),
  };
}
