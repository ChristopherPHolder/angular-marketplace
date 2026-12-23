import type { Incident } from '@marketplace/entities/incident/model';

/**
 * Believable incidents, the same every time. Say only what the test is about:
 * `incidentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const incidentMother = {
  build: (changes: Partial<Incident> = {}): Incident => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Incident> = {}): readonly Incident[] =>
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

function create(n: number): Incident {
  return {
    id: `demo:${n + 1}`,
    status: pick(['resolved', 'open', 'working'] as const, n),
    title: numbered(
      ['Payments are slow', 'Water in the cellar', 'Wrong labels printed'],
      n,
    ),
    severity: pick(['minor', 'major', 'critical'] as const, n),
    area: pick(['system', 'building', 'quality'] as const, n),
    reporterId: `demo:${(n % 7) + 1}`,
    reporterName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    assigneeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    assigneeName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    startedAt: daysFromStart(between(-60, 0, n)),
    resolvedAt: n % 4 === 3 ? undefined : daysFromStart(between(-20, 0, n)),
    summary:
      n % 4 === 3
        ? undefined
        : pick(['A provider answers slowly.', 'A pipe broke.'], n),
  };
}
