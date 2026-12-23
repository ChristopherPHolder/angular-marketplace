import { readApprovalRule } from './read-approval-rule';
import {
  approvalRuleWords,
  selectApprovalRules,
} from './select-approval-rules';
import type { ApprovalRule } from './approval-rule';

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

describe(readApprovalRule, () => {
  it('reads what we send, and nothing else', () => {
    expect(readApprovalRule({ ...approvalRule, surprise: true })).toEqual(
      approvalRule,
    );
  });

  it('refuses it without name', () => {
    expect(
      readApprovalRule({ ...approvalRule, name: undefined }),
    ).toBeUndefined();
    expect(
      readApprovalRule({ ...approvalRule, status: 'made-up' }),
    ).toBeUndefined();
    expect(readApprovalRule('a text')).toBeUndefined();
  });
});

describe(selectApprovalRules, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...approvalRule,
      id: `demo:${id}`,
    }));
    const all = [approvalRule, ...others];

    expect(approvalRuleWords(approvalRule)).toContain('Large orders');
    expect(
      selectApprovalRules(all, { text: 'large', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectApprovalRules(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectApprovalRules(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
