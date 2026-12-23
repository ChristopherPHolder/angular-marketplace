import type { Money } from '@marketplace/toolkit/money';
import type { Document } from '@marketplace/entities/document/model';

/**
 * Believable documents, the same every time. Say only what the test is about:
 * `documentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const documentMother = {
  build: (changes: Partial<Document> = {}): Document => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Document> = {}): readonly Document[] =>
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

function create(n: number): Document {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['final', 'draft', 'review', 'expired', 'archived', 'deleted'] as const,
      n,
    ),
    title: numbered(
      [
        'Rental contract',
        'Our year',
        'How we handle returns',
        'Certificate of conformity',
      ],
      n,
    ),
    number: pick(['D-2001', 'D-2002'], n),
    kind: pick(
      [
        'contract',
        'certificate',
        'policy',
        'handbook',
        'record',
        'report',
      ] as const,
      n,
    ),
    visibility:
      n % 4 === 3
        ? undefined
        : pick(['certain', 'company', 'signed-in', 'everyone'] as const, n),
    readerIds:
      n % 4 === 3
        ? undefined
        : Array.from({ length: 2 }, (_, index) => `demo:${n + index + 1}`),
    summary:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Prices are fixed for a year.',
              'What to do when a parcel comes back.',
            ],
            n,
          ),
    text:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Both sides can end this with three months’ notice.',
              'Check it, grade it and put it back.',
            ],
            n,
          ),
    fileName:
      n % 4 === 3
        ? undefined
        : pick(['contract-2026.pdf', 'certificate.pdf'], n),
    aboutKind:
      n % 4 === 3
        ? undefined
        : pick(['item', 'company', 'user', 'store'] as const, n),
    aboutId: n % 4 === 3 ? undefined : pick(['demo:1', 'demo:2'], n),
    aboutName:
      n % 4 === 3
        ? undefined
        : pick(['A-10401', 'Calder Schools', 'Eastmere'], n),
    ownerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    ownerName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    version: between(1, 6, n),
    amount: n % 4 === 3 ? undefined : euros(between(200, 40000, n)),
    startsAt: n % 4 === 3 ? undefined : daysFromStart(between(-300, -30, n)),
    endsAt: n % 4 === 3 ? undefined : daysFromStart(between(10, 300, n)),
    keepUntil: n % 4 === 3 ? undefined : daysFromStart(between(400, 3000, n)),
    confirmedByIds: Array.from(
      { length: 3 },
      (_, index) => `demo:${n + index + 1}`,
    ),
    updatedAt: daysFromStart(between(-200, 0, n)),
  };
}
