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
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
  BusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';
import { BusinessRuleRecordPage } from './business-rule-record-page';

describe(BusinessRuleRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = businessRuleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBusinessRuleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(BusinessRuleRepositoryFake).setBusinessRules([one]);
    TestBed.createComponent(BusinessRuleRecordPage);

    expect(
      (await screen.findAllByText(businessRuleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
