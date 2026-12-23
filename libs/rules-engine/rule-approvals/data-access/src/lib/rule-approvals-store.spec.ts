import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ApprovalRuleRepositoryFake,
  approvalRuleMother,
  provideApprovalRuleRepositoryFake,
} from '@marketplace/entities/approval-rule/testing';
import { provideBusinessRuleRepositoryFake } from '@marketplace/entities/business-rule/testing';
import { RuleApprovalsStore } from './rule-approvals-store';

describe(RuleApprovalsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, approvalRuleFake } = createStore();
    approvalRuleFake.setApprovalRules(approvalRuleMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(approvalRuleMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
  });

  it('takes a step', async () => {
    const { store, approvalRuleFake } = createStore();
    const approvalRule = approvalRuleMother.build({ status: 'draft' });
    approvalRuleFake.setApprovalRules([approvalRule]);

    await expect(store.move(approvalRule, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(approvalRuleFake.getApprovalRules()).toMatchObject([
      { status: 'active' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'submit-a-rule-change',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rules-engine/rule-approvals/submit-a-rule-change',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideApprovalRuleRepositoryFake(),
        provideBusinessRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RuleApprovalsStore),
      api: TestBed.inject(ApiClientFake),
      approvalRuleFake: TestBed.inject(ApprovalRuleRepositoryFake),
    };
  }
});
