import type { Vehicle } from '@marketplace/entities/vehicle/model';

/**
 * Believable vehicles, the same every time. Say only what the test is about:
 * `vehicleMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const vehicleMother = {
  build: (changes: Partial<Vehicle> = {}): Vehicle => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Vehicle> = {}): readonly Vehicle[] =>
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

function create(n: number): Vehicle {
  return {
    id: `demo:${n + 1}`,
    status: pick(['ready', 'on-the-road', 'workshop', 'retired'] as const, n),
    name: numbered(['Van 1', 'Box truck 2', 'Cargo bike 3'], n),
    plate: pick(['XA 1024', 'XB 7730'], n),
    kind: pick(['van', 'truck', 'bike', 'car', 'trailer'] as const, n),
    payload: between(80, 3500, n),
    kilometres: between(500, 240000, n),
    inspectionDueAt: daysFromStart(between(-20, 360, n)),
    electric: n % 3 === 0,
    note:
      n % 4 === 3
        ? undefined
        : pick(['The side door sticks.', 'Charge it overnight.'], n),
  };
}
