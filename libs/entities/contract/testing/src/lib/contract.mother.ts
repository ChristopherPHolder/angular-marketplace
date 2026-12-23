import type { Money } from '@marketplace/toolkit/money';
import type { Contract } from '@marketplace/entities/contract/model';

/**
 * Believable contracts, the same every time. Say only what the test is about:
 * `contractMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const contractMother = {
  build: (changes: Partial<Contract> = {}): Contract => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Contract> = {}): readonly Contract[] =>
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

function create(n: number): Contract {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['signed', 'draft', 'review', 'ended', 'cancelled'] as const,
      n,
    ),
    title: numbered(
      [
        'Delivery agreement',
        'Framework for supplies',
        'Cleaning of the stores',
      ],
      n,
    ),
    number: pick(['C-2001', 'C-2002', 'C-2003'], n),
    kind: pick(['supply', 'service', 'sales', 'lease'] as const, n),
    companyId: `demo:${(n % 7) + 1}`,
    companyName: pick(
      ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    value: euros(between(1000, 90000, n)),
    startsAt: daysFromStart(between(-500, 0, n)),
    endsAt: daysFromStart(between(1, 500, n)),
    noticeDays: between(14, 180, n),
    renews: n % 3 === 0,
  };
}
