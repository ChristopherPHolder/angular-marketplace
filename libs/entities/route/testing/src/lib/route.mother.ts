import type { Route } from '@marketplace/entities/route/model';

/**
 * Believable rounds, the same every time. Say only what the test is about:
 * `routeMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const routeMother = {
  build: (changes: Partial<Route> = {}): Route => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Route> = {}): readonly Route[] =>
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

function create(n: number): Route {
  return {
    id: `demo:${n + 1}`,
    status: pick(['finished', 'planned', 'driving', 'cancelled'] as const, n),
    name: numbered(['Morning round north', 'Harbour round', 'Late pickups'], n),
    vehicleId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    vehicleName:
      n % 4 === 3
        ? undefined
        : pick(['Van 1', 'Box truck 2', 'Cargo bike 3'], n),
    userId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    userName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    startsAt: daysFromStart(between(-10, 10, n)),
    distance: between(4, 180, n),
    stops: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      address: pick(['12 Harbour Street', '4 Mill Lane'], n),
      task: pick(['deliver', 'collect'] as const, n),
      done: n % 3 === 0,
    })),
  };
}
