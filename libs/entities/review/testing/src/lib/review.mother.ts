import type { Picture } from '@marketplace/core/media/util';
import type { Review } from '@marketplace/entities/review/model';

/**
 * Believable reviews, the same every time. Say only what the test is about:
 * `reviewMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const reviewMother = {
  build: (changes: Partial<Review> = {}): Review => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Review> = {}): readonly Review[] =>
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

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): Review {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'pending', 'hidden', 'rejected'] as const, n),
    rating: 5 - (n % 5),
    title: numbered(
      ['Exactly as described', 'Better than expected', 'Good, with one catch'],
      n,
    ),
    text: pick(
      [
        'Quick answers, careful packing and no surprises.',
        'A small scratch nobody mentioned, but we found a fair solution.',
        'I would buy here again without thinking twice.',
      ],
      n,
    ),
    authorId: `demo:${(n % 7) + 1}`,
    authorName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    listingId: `demo:${(n % 7) + 1}`,
    listingName: pick(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    sellerId: `demo:${(n % 7) + 1}`,
    sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
    pictures: Array.from({ length: 2 }, (_, index) => drawing(n + index)),
    verified: n % 3 === 0,
    helpful: between(0, 60, n),
    answer:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Thank you! Enjoy it.',
              'Sorry about that. We sent you a message.',
            ],
            n,
          ),
    writtenAt: daysFromStart(between(-500, 0, n)),
  };
}
