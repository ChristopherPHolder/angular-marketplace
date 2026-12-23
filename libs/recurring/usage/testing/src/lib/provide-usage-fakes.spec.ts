import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SubscriptionRepository } from '@marketplace/entities/subscription/data-access';
import {
  SubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import { UsageStore } from '@marketplace/recurring/usage/data-access';
import { provideUsageFakes } from './provide-usage-fakes';

describe(provideUsageFakes, () => {
  it('starts with a few subscriptions', async () => {
    TestBed.configureTestingModule({
      providers: [provideUsageFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(UsageStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideUsageFakes({
          subscriptions: [subscriptionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(SubscriptionRepositoryFake).getSubscriptions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideUsageFakes()] });
    TestBed.inject(SubscriptionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SubscriptionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
