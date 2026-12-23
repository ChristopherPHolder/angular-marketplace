import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
  BusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';
import { BusinessRulesPage } from './business-rules-page';

describe(BusinessRulesPage, () => {
  it('shows what there is', async () => {
    const one = businessRuleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBusinessRuleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(BusinessRuleRepositoryFake).setBusinessRules([one]);
    TestBed.createComponent(BusinessRulesPage);

    expect(
      (await screen.findAllByText(businessRuleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
