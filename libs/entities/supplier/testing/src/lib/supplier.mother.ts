import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Supplier } from '@marketplace/entities/supplier/model';

/**
 * Believable suppliers, the same every time. Say only what the test is about:
 * `supplierMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const supplierMother = {
  build: (changes: Partial<Supplier> = {}): Supplier => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Supplier> = {}): readonly Supplier[] =>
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

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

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

function create(n: number): Supplier {
  return {
    id: `demo:${n + 1}`,
    status: pick(['approved', 'proposed', 'paused', 'blocked'] as const, n),
    name: numbered(
      ['Alderway Wholesale', 'Brightwater Parts', 'Cinderford Textiles'],
      n,
    ),
    number: pick(['L-701', 'L-702'], n),
    logo: n % 4 === 3 ? undefined : drawing(n),
    contactName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    email: pick(
      ['ada@mail.invalid', 'milo@mail.invalid', 'noor@mail.invalid'],
      n,
    ),
    phone: n % 4 === 3 ? undefined : pick(['+00 555 0131', '+00 555 0132'], n),
    street: pick(['12 Harbour Street', '4 Mill Lane'], n),
    city: pick(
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
    country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
    goods: someOf(['Lamps', 'Spare parts', 'Packaging', 'Tools'], n),
    minimumOrder: euros(between(50, 500, n)),
    deliveryDays: between(2, 30, n),
    paymentDays: between(7, 60, n),
    onTime: between(70, 100, n),
    faulty: between(0, 8, n),
    note:
      n % 4 === 3
        ? undefined
        : pick(['Closed in August.', 'Ask for the green list.'], n),
    since: daysFromStart(between(-2000, 0, n)),
  };
}
