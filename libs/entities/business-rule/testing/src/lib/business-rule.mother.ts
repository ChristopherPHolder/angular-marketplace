import type { BusinessRule } from '@marketplace/entities/business-rule/model';

/**
 * Believable rules, the same every time. Say only what the test is about:
 * `businessRuleMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const businessRuleMother = {
  build: (changes: Partial<BusinessRule> = {}): BusinessRule => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<BusinessRule> = {},
  ): readonly BusinessRule[] =>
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

function create(n: number): BusinessRule {
  return {
    id: `demo:${n + 1}`,
    status: pick(['live', 'draft', 'testing', 'off'] as const, n),
    name: numbered(
      ['Free delivery over fifty', 'Check new sellers', 'Never below cost'],
      n,
    ),
    area: pick(['pricing', 'delivery', 'trust', 'rewards'] as const, n),
    condition: pick(
      [
        'The bag is worth more than 50',
        'A seller is new',
        'A price is under cost',
      ],
      n,
    ),
    outcome: pick(
      ['Delivery costs nothing', 'Somebody looks first', 'Refuse it'],
      n,
    ),
    priority: between(1, 100, n),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    validFrom: n % 4 === 3 ? undefined : daysFromStart(between(-300, 0, n)),
    matches: between(0, 5000, n),
  };
}
