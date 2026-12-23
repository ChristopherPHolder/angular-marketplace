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
  RevenueSchedulesSeed,
  provideRevenueSchedulesFakes,
} from '@marketplace/recurring/revenue-schedules/testing';
import { RevenueSchedulesPage } from '../revenue-schedules-page/revenue-schedules-page';

describe(RevenueSchedulesPage, () => {
  it('shows what there is', async () => {
    const subscriptions = subscriptionMother.list(3, {});
    await openPage({ subscriptions });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Revenue schedules',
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
    seed: RevenueSchedulesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRevenueSchedulesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: RevenueSchedulesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SubscriptionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
