import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { approvalRuleTitle } from '@marketplace/entities/approval-rule/model';
import {
  approvalRuleMother,
  provideApprovalRuleRepositoryFake,
  ApprovalRuleRepositoryFake,
} from '@marketplace/entities/approval-rule/testing';
import { ApprovalRuleRecordPage } from './approval-rule-record-page';

describe(ApprovalRuleRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = approvalRuleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideApprovalRuleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ApprovalRuleRepositoryFake).setApprovalRules([one]);
    TestBed.createComponent(ApprovalRuleRecordPage);

    expect(
      (await screen.findAllByText(approvalRuleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
