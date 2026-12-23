import type { ApprovalRule } from './approval-rule';
import {
  approvalRuleProblem,
  canApprovalRuleBecome,
  isApprovalRuleOpen,
  nextApprovalRuleStatuses,
} from './approval-rule-rules';

const approvalRule: ApprovalRule = {
  id: 'demo:1',
  status: 'draft',
  name: 'Large orders',
  subject: 'order',
  threshold: { amount: 100, currency: 'EUR' },
  approverId: 'demo:1',
  approverName: 'Somebody',
  steps: 1,
};
const create = (changes: Partial<ApprovalRule> = {}): ApprovalRule => ({
  ...approvalRule,
  ...changes,
});

describe('the rules of an approval rule', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextApprovalRuleStatuses(one)).toEqual(['active']);
    expect(canApprovalRuleBecome(one, 'active')).toBe(true);
    expect(canApprovalRuleBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isApprovalRuleOpen(create({ status: 'draft' }))).toBe(true);
    expect(isApprovalRuleOpen(create({ status: 'active' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      approvalRuleProblem(create({ approverId: 'demo:3', backupId: 'demo:3' })),
    ).toBe('Somebody else has to stand in');
    expect(
      approvalRuleProblem(create({ approverId: 'demo:3', backupId: 'demo:4' })),
    ).toBeUndefined();
  });
});
