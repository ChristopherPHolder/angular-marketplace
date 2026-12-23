import type { Policy } from '@marketplace/entities/policy/model';

/**
 * Believable policies, the same every time. Say only what the test is about:
 * `policyMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const policyMother = {
  build: (changes: Partial<Policy> = {}): Policy => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Policy> = {}): readonly Policy[] =>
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

function create(n: number): Policy {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'draft', 'review', 'retired'] as const, n),
    title: numbered(
      ['Returns', 'What may be sold', 'Passwords and sign-in'],
      n,
    ),
    area: pick(['selling', 'buying', 'security', 'people'] as const, n),
    summary: pick(
      [
        'Fourteen days to send it back.',
        'No weapons and no living animals.',
        'Two steps to sign in for staff.',
      ],
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    version: between(1, 8, n),
    effectiveAt: daysFromStart(between(-400, 30, n)),
    reviewAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 400, n)),
  };
}
