import type { Money } from '@marketplace/toolkit/money';
import type { ApprovalRule } from '@marketplace/entities/approval-rule/model';

/**
 * Believable approval rules, the same every time. Say only what the test is about:
 * `approvalRuleMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const approvalRuleMother = {
  build: (changes: Partial<ApprovalRule> = {}): ApprovalRule => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<ApprovalRule> = {},
  ): readonly ApprovalRule[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): ApprovalRule {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'draft', 'paused'] as const, n),
    name: numbered(['Large orders', 'New suppliers', 'Big discounts'], n),
    subject: pick(['order', 'purchase', 'discount', 'payment'] as const, n),
    threshold: euros(between(100, 20000, n)),
    approverId: `demo:${(n % 7) + 1}`,
    approverName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    backupId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    backupName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    companyId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    companyName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
            n,
          ),
    steps: between(1, 3, n),
  };
}
