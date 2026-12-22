import type { Money } from '@marketplace/toolkit/money';
import type { Shipment } from '@marketplace/entities/shipment/model';

/**
 * Believable deliveries, the same every time. Say only what the test is about:
 * `shipmentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const shipmentMother = {
  build: (changes: Partial<Shipment> = {}): Shipment => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Shipment> = {}): readonly Shipment[] =>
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

function create(n: number): Shipment {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'delivered',
        'preparing',
        'sent',
        'delayed',
        'out-for-delivery',
        'returned',
        'lost',
        'cancelled',
      ] as const,
      n,
    ),
    trackingNumber: numbered(['TR 4410 220', 'TR 9031 118'], n),
    orderId: `demo:${(n % 7) + 1}`,
    orderName: pick(['A-10234', 'A-10587', 'A-11002'], n),
    carrier: pick(['Swift Parcel', 'Heavy Haul', 'Bike Courier'], n),
    direction: pick(['outbound', 'return'] as const, n),
    fromAddressId: `demo:${(n % 7) + 1}`,
    fromAddressName: pick(
      [
        '12 Harbour Street',
        '4 Mill Lane',
        '88 Orchard Road',
        '31 Station Square',
      ],
      n,
    ),
    toAddressId: `demo:${(n % 7) + 1}`,
    toAddressName: pick(
      [
        '12 Harbour Street',
        '4 Mill Lane',
        '88 Orchard Road',
        '31 Station Square',
      ],
      n,
    ),
    weight: between(1, 40, n),
    parcels: between(1, 4, n),
    cost: n % 4 === 3 ? undefined : euros(between(4, 80, n)),
    events: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      at: daysFromStart(between(-6, 0, n)),
      place: pick(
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
      text: pick(
        ['Picked up', 'Sorted', 'On the delivery vehicle', 'Handed over'],
        n,
      ),
    })),
    sentAt: n % 4 === 3 ? undefined : daysFromStart(between(-60, 0, n)),
    expectedAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 6, n)),
  };
}
