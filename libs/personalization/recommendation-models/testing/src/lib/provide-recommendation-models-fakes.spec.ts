import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BusinessRuleRepository } from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { RecommendationModelsStore } from '@marketplace/personalization/recommendation-models/data-access';
import { provideRecommendationModelsFakes } from './provide-recommendation-models-fakes';

describe(provideRecommendationModelsFakes, () => {
  it('starts with a few rules', async () => {
    TestBed.configureTestingModule({
      providers: [provideRecommendationModelsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RecommendationModelsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRecommendationModelsFakes({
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
      providers: [provideRecommendationModelsFakes()],
    });
    TestBed.inject(BusinessRuleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BusinessRuleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
