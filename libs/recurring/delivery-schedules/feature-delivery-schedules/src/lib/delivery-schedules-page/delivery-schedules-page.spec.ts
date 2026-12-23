import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { subscriptionTitle } from '@marketplace/entities/subscription/model';
import {
  SubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import {
  DeliverySchedulesSeed,
  provideDeliverySchedulesFakes,
} from '@marketplace/recurring/delivery-schedules/testing';
import { DeliverySchedulesPage } from '../delivery-schedules-page/delivery-schedules-page';

describe(DeliverySchedulesPage, () => {
  it('shows what there is', async () => {
    const subscriptions = subscriptionMother.list(3, {});
    await openPage({ subscriptions });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Delivery schedules',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(subscriptionTitle(subscriptions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { subscriptions: subscriptionMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const subscriptions = subscriptionMother.list(1, {});
    await openPage({ subscriptions }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SubscriptionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(subscriptionTitle(subscriptions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      subscriptions: subscriptionMother.list(2, { status: 'trial' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(SubscriptionRepositoryFake)
          .getSubscriptions()
          .map(({ status }) => status),
      )
      .toEqual(['active', 'active']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = subscriptionMother.list(2);
    await openPage(
      {
        subscriptions: [
          { ...first, status: 'trial' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(subscriptionTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(subscriptionTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: DeliverySchedulesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideDeliverySchedulesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: DeliverySchedulesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SubscriptionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
