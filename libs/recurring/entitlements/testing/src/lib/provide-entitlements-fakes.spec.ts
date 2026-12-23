import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SubscriptionRepository } from '@marketplace/entities/subscription/data-access';
import {
  SubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import { EntitlementsStore } from '@marketplace/recurring/entitlements/data-access';
import { provideEntitlementsFakes } from './provide-entitlements-fakes';

describe(provideEntitlementsFakes, () => {
  it('starts with a few subscriptions', async () => {
    TestBed.configureTestingModule({
      providers: [provideEntitlementsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(EntitlementsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEntitlementsFakes({
          subscriptions: [subscriptionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(SubscriptionRepositoryFake).getSubscriptions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideEntitlementsFakes()] });
    TestBed.inject(SubscriptionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SubscriptionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
