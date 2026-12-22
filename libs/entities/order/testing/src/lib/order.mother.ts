import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Order } from '@marketplace/entities/order/model';

/**
 * Believable orders, the same every time. Say only what the test is about:
 * `orderMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const orderMother = {
  build: (changes: Partial<Order> = {}): Order => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Order> = {}): readonly Order[] =>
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

function create(n: number): Order {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'delivered',
        'placed',
        'paid',
        'preparing',
        'ready',
        'shipped',
        'returned',
        'cancelled',
      ] as const,
      n,
    ),
    number: numbered(['A-10234', 'A-10587', 'A-11002'], n),
    buyerId: `demo:${(n % 7) + 1}`,
    buyerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    sellerId: `demo:${(n % 7) + 1}`,
    sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
    lines: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      listingId: `demo:${(n % 7) + 1}`,
      listingName: pick(
        ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
        n,
      ),
      quantity: between(1, 3, n),
      price: euros(between(10, 400, n)),
      picture: n % 4 === 3 ? undefined : drawing(n),
    })),
    subtotal: euros(between(20, 900, n)),
    delivery: euros(between(0, 20, n)),
    tax: euros(between(4, 180, n)),
    total: euros(between(24, 920, n)),
    addressId: `demo:${(n % 7) + 1}`,
    addressName: pick(
      [
        '12 Harbour Street',
        '4 Mill Lane',
        '88 Orchard Road',
        '31 Station Square',
      ],
      n,
    ),
    deliveryMode: pick(['parcel', 'freight', 'pickup', 'digital'] as const, n),
    note: n % 4 === 3 ? undefined : pick(['Please pack it as a present.'], n),
    placedAt: daysFromStart(between(-300, 0, n)),
    expectedAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 9, n)),
  };
}
