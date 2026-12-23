import type { Money } from '@marketplace/toolkit/money';
import type { DeliveryArea } from '@marketplace/entities/delivery-area/model';

/**
 * Believable delivery areas, the same every time. Say only what the test is about:
 * `deliveryAreaMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const deliveryAreaMother = {
  build: (changes: Partial<DeliveryArea> = {}): DeliveryArea => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<DeliveryArea> = {},
  ): readonly DeliveryArea[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): DeliveryArea {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'paused'] as const, n),
    name: numbered(['Old town', 'Harbour district', 'Northern villages'], n),
    postalCodes: someOf(['10200', '10210'], n),
    fee: euros(between(3, 25, n)),
    freeFrom: n % 4 === 3 ? undefined : euros(between(50, 200, n)),
    leadDays: between(1, 6, n),
    weekdays: someOf(['Monday', 'Wednesday', 'Friday'], n),
    sameDay: n % 3 === 0,
  };
}
