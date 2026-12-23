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
  EntitlementsSeed,
  provideEntitlementsFakes,
} from '@marketplace/recurring/entitlements/testing';
import { SeatsInUseWidget } from '../seats-in-use-widget/seats-in-use-widget';

describe(SeatsInUseWidget, () => {
  it('adds up what counts', async () => {
    mountSeatsInUse();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('28');
  });

  it('disappears when there is nothing to show', async () => {
    mountSeatsInUse({
      seed: { subscriptions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No seat was bought');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSeatsInUse({ seed: { subscriptions: [] } });

    const words = await screen.findByText('No seat was bought');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSeatsInUse({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSeatsInUse({
    seed = {
      subscriptions: subscriptionMother.list(4, {
        status: 'active',
        quantity: 7,
        price: { amount: 10, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EntitlementsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEntitlementsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SubscriptionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SeatsInUseWidget);
    return repository;
  }
});
