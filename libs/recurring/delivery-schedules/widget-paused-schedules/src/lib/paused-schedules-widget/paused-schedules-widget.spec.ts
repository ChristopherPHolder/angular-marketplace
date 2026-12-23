import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import {
  DeliverySchedulesSeed,
  provideDeliverySchedulesFakes,
} from '@marketplace/recurring/delivery-schedules/testing';
import { PausedSchedulesWidget } from '../paused-schedules-widget/paused-schedules-widget';

describe(PausedSchedulesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountPausedSchedules({
      seed: { subscriptions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody paused');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPausedSchedules({ seed: { subscriptions: [] } });

    const words = await screen.findByText('Nobody paused');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPausedSchedules({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPausedSchedules();

    expect(
      (
        await screen.findAllByText(subscriptionMother.list(1)[0].planName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountPausedSchedules({
    seed = {
      subscriptions: subscriptionMother.list(4, {
        status: 'paused',
        nextAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DeliverySchedulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDeliverySchedulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SubscriptionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PausedSchedulesWidget);
    return repository;
  }
});
