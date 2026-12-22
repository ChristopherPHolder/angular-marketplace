import type { Money } from '@marketplace/toolkit/money';
import type { Booking } from '@marketplace/entities/booking/model';

/**
 * Believable bookings, the same every time. Say only what the test is about:
 * `bookingMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const bookingMother = {
  build: (changes: Partial<Booking> = {}): Booking => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Booking> = {}): readonly Booking[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Booking {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'confirmed',
        'requested',
        'completed',
        'declined',
        'cancelled',
        'missed',
      ] as const,
      n,
    ),
    listingId: `demo:${(n % 7) + 1}`,
    listingName: pick(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    guestId: `demo:${(n % 7) + 1}`,
    guestName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    kind: pick(['viewing', 'reservation', 'stay', 'appointment'] as const, n),
    startsAt: daysFromStart(between(-30, 60, n)),
    endsAt: daysFromStart(between(61, 70, n)),
    people: between(1, 6, n),
    total: n % 4 === 3 ? undefined : euros(between(40, 900, n)),
    deposit: n % 4 === 3 ? undefined : euros(between(20, 200, n)),
    place: pick(['At the entrance', 'Reception', 'Video call'], n),
    note:
      n % 4 === 3
        ? undefined
        : pick(['We arrive by train.', 'Two of us are coming.'], n),
    bookedAt: daysFromStart(between(-60, 0, n)),
  };
}
