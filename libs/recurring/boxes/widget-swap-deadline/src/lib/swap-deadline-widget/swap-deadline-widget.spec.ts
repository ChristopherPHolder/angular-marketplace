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
  BoxesSeed,
  provideBoxesFakes,
} from '@marketplace/recurring/boxes/testing';
import { SwapDeadlineWidget } from '../swap-deadline-widget/swap-deadline-widget';

describe(SwapDeadlineWidget, () => {
  it('counts down to the next one', async () => {
    mountSwapDeadline();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountSwapDeadline({
      seed: { subscriptions: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('There is no box to swap')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountSwapDeadline({
      seed: { subscriptions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is no box to swap');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSwapDeadline({ seed: { subscriptions: [] } });

    const words = await screen.findByText('There is no box to swap');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSwapDeadline({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSwapDeadline({
    seed = {
      subscriptions: [
        subscriptionMother.build({
          id: 'demo:1',
          status: 'active',
          nextAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BoxesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBoxesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SubscriptionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SwapDeadlineWidget);
    return repository;
  }
});
