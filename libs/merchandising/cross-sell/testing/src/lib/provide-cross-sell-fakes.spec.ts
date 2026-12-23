import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BusinessRuleRepository } from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { CrossSellStore } from '@marketplace/merchandising/cross-sell/data-access';
import { provideCrossSellFakes } from './provide-cross-sell-fakes';

describe(provideCrossSellFakes, () => {
  it('starts with a few rules', async () => {
    TestBed.configureTestingModule({
      providers: [provideCrossSellFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CrossSellStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCrossSellFakes({
          businessRules: [businessRuleMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(BusinessRuleRepositoryFake).getBusinessRules(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCrossSellFakes()] });
    TestBed.inject(BusinessRuleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BusinessRuleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
