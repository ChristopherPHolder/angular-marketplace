import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { approvalRuleTitle } from '@marketplace/entities/approval-rule/model';
import {
  approvalRuleMother,
  provideApprovalRuleRepositoryFake,
  ApprovalRuleRepositoryFake,
} from '@marketplace/entities/approval-rule/testing';
import { ApprovalRulesPage } from './approval-rules-page';

describe(ApprovalRulesPage, () => {
  it('shows what there is', async () => {
    const one = approvalRuleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideApprovalRuleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ApprovalRuleRepositoryFake).setApprovalRules([one]);
    TestBed.createComponent(ApprovalRulesPage);

    expect(
      (await screen.findAllByText(approvalRuleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
