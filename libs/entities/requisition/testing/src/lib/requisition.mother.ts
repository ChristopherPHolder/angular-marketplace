import type { Money } from '@marketplace/toolkit/money';
import type { Requisition } from '@marketplace/entities/requisition/model';

/**
 * Believable requisitions, the same every time. Say only what the test is about:
 * `requisitionMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const requisitionMother = {
  build: (changes: Partial<Requisition> = {}): Requisition => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Requisition> = {},
  ): readonly Requisition[] =>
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

function create(n: number): Requisition {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'approved',
        'draft',
        'waiting',
        'rejected',
        'ordered',
        'cancelled',
      ] as const,
      n,
    ),
    title: numbered(['Lamps for the reading room', 'A second workbench'], n),
    requesterId: `demo:${(n % 7) + 1}`,
    requesterName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    companyId: `demo:${(n % 7) + 1}`,
    companyName: pick(
      ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
      n,
    ),
    listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    listingName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
            n,
          ),
    quantity: between(1, 30, n),
    unitPrice: euros(between(10, 500, n)),
    total: euros(between(10, 15000, n)),
    reason:
      n % 4 === 3
        ? undefined
        : pick(['The old one broke.', 'We have three new people.'], n),
    approverId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    approverName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    answer: n % 4 === 3 ? undefined : pick(['Not before next quarter.'], n),
    neededBy: n % 4 === 3 ? undefined : daysFromStart(between(3, 60, n)),
    createdAt: daysFromStart(between(-60, 0, n)),
  };
}
