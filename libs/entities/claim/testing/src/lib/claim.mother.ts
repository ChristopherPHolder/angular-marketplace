import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Claim } from '@marketplace/entities/claim/model';

/**
 * Believable claims, the same every time. Say only what the test is about:
 * `claimMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const claimMother = {
  build: (changes: Partial<Claim> = {}): Claim => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Claim> = {}): readonly Claim[] =>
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

function create(n: number): Claim {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'decided',
        'open',
        'waiting-for-seller',
        'waiting-for-buyer',
        'escalated',
        'withdrawn',
      ] as const,
      n,
    ),
    subject: numbered(
      [
        'It never arrived',
        'Not as described',
        'Damaged on the way',
        'A part is missing',
      ],
      n,
    ),
    description: pick(
      [
        'The parcel was open and one part was gone.',
        'Tracking has said the same for two weeks.',
        'The color is different from the pictures.',
      ],
      n,
    ),
    reason: pick(
      [
        'not-arrived',
        'not-as-described',
        'damaged',
        'changed-mind',
        'unknown-payment',
      ] as const,
      n,
    ),
    wish: pick(
      ['refund', 'partial-refund', 'replacement', 'repair'] as const,
      n,
    ),
    orderId: `demo:${(n % 7) + 1}`,
    orderName: pick(['A-10234', 'A-10587', 'A-11002'], n),
    openedById: `demo:${(n % 7) + 1}`,
    openedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    amount: euros(between(10, 600, n)),
    evidence: Array.from({ length: 2 }, (_, index) => drawing(n + index)),
    decision:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'The buyer gets the money back.',
              'The seller sends the missing part.',
            ],
            n,
          ),
    openedAt: daysFromStart(between(-90, 0, n)),
    answerBy: daysFromStart(between(-2, 6, n)),
  };
}
