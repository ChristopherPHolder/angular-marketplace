import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SubscriptionRepository } from '@marketplace/entities/subscription/data-access';
import {
  SubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import { DeliverySchedulesStore } from '@marketplace/recurring/delivery-schedules/data-access';
import { provideDeliverySchedulesFakes } from './provide-delivery-schedules-fakes';

describe(provideDeliverySchedulesFakes, () => {
  it('starts with a few subscriptions', async () => {
    TestBed.configureTestingModule({
      providers: [provideDeliverySchedulesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DeliverySchedulesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDeliverySchedulesFakes({
          subscriptions: [subscriptionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(SubscriptionRepositoryFake).getSubscriptions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideDeliverySchedulesFakes()],
    });
    TestBed.inject(SubscriptionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SubscriptionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
