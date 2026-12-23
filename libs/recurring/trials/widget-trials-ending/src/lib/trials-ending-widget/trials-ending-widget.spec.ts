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
  TrialsSeed,
  provideTrialsFakes,
} from '@marketplace/recurring/trials/testing';
import { TrialsEndingWidget } from '../trials-ending-widget/trials-ending-widget';

describe(TrialsEndingWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountTrialsEnding({
      seed: { subscriptions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No trial is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTrialsEnding({ seed: { subscriptions: [] } });

    const words = await screen.findByText('No trial is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTrialsEnding({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTrialsEnding();

    expect(
      (
        await screen.findAllByText(subscriptionMother.list(1)[0].planName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountTrialsEnding({
    seed = {
      subscriptions: subscriptionMother.list(4, {
        status: 'trial',
        nextAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TrialsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTrialsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SubscriptionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TrialsEndingWidget);
    return repository;
  }
});
