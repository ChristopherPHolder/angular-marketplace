import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ApprovalRuleRepository } from '@marketplace/entities/approval-rule/data-access';
import {
  ApprovalRuleRepositoryFake,
  approvalRuleMother,
} from '@marketplace/entities/approval-rule/testing';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import { provideRuleApprovalsFakes } from './provide-rule-approvals-fakes';

describe(provideRuleApprovalsFakes, () => {
  it('starts with a few approval rules', async () => {
    TestBed.configureTestingModule({
      providers: [provideRuleApprovalsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RuleApprovalsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRuleApprovalsFakes({
          approvalRules: [approvalRuleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ApprovalRuleRepositoryFake).getApprovalRules(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideRuleApprovalsFakes()],
    });
    TestBed.inject(ApprovalRuleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ApprovalRuleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
