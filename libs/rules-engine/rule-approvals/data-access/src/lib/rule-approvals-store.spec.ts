import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ApprovalRuleRepositoryFake,
  approvalRuleMother,
  provideApprovalRuleRepositoryFake,
} from '@marketplace/entities/approval-rule/testing';
import { provideBusinessRuleRepositoryFake } from '@marketplace/entities/business-rule/testing';
import { RuleApprovalsStore } from './rule-approvals-store';

describe(RuleApprovalsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, approvalRuleFake } = createStore();
    approvalRuleFake.setApprovalRules(approvalRuleMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.approvalRules(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.approvalRules(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApprovalRuleRepositoryFake(),
        provideBusinessRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RuleApprovalsStore),
      approvalRuleFake: TestBed.inject(ApprovalRuleRepositoryFake),
    };
  }
});
