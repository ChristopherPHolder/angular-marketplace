import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BusinessRuleRepository } from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { LowImpactDeliveryStore } from '@marketplace/sustainability/low-impact-delivery/data-access';
import { provideLowImpactDeliveryFakes } from './provide-low-impact-delivery-fakes';

describe(provideLowImpactDeliveryFakes, () => {
  it('starts with a few rules', async () => {
    TestBed.configureTestingModule({
      providers: [provideLowImpactDeliveryFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LowImpactDeliveryStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLowImpactDeliveryFakes({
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
      providers: [provideLowImpactDeliveryFakes()],
    });
    TestBed.inject(BusinessRuleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BusinessRuleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
