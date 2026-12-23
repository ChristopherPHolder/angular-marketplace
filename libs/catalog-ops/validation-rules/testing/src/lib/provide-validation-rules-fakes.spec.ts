import { TestBed } from '@angular/core/testing';
import { ValidationRulesStore } from '@marketplace/catalog-ops/validation-rules/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BusinessRuleRepository } from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { provideValidationRulesFakes } from './provide-validation-rules-fakes';

describe(provideValidationRulesFakes, () => {
  it('starts with a few rules', async () => {
    TestBed.configureTestingModule({
      providers: [provideValidationRulesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ValidationRulesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideValidationRulesFakes({
          businessRules: [businessRuleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(BusinessRuleRepositoryFake).getBusinessRules(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideValidationRulesFakes()],
    });
    TestBed.inject(BusinessRuleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BusinessRuleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
