import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { ApprovalRule } from '@marketplace/entities/approval-rule/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ApprovalRuleRecord = Omit<
  ApprovalRule,
  'approverName' | 'backupName' | 'companyName'
>;

/** Approval rules on the first day, the same ones every time the server starts. */
export function makeApprovalRules(
  demo: DemoStart,
  chance: Chance,
): readonly ApprovalRuleRecord[] {
  return count(60, (number) => {
    const { employees } = demo.world.company;
    const first = number % employees.length;
    return {
      id: `demo:${number}`,
      name: `${chance.pick(['Large orders', 'New suppliers', 'Big discounts', 'Refunds'])} ${number}`,
      status: chance.weighted({ draft: 1, active: 6, paused: 1 }),
      subject: chance.pick([
        'order',
        'purchase',
        'discount',
        'payment',
      ] as const),
      threshold: demo.money(chance.between(1, 200) * 100),
      approverId: employees[first].id,
      backupId: chance.happens(0.6)
        ? employees[(first + 1) % employees.length].id
        : undefined,
      companyId: chance.happens(0.2)
        ? chance.pick(demo.world.company.companies).id
        : undefined,
      steps: chance.between(1, 3),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
