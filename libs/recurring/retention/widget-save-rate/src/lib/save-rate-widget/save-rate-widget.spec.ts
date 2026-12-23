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
  RetentionSeed,
  provideRetentionFakes,
} from '@marketplace/recurring/retention/testing';
import { SaveRateWidget } from '../save-rate-widget/save-rate-widget';

describe(SaveRateWidget, () => {
  it('adds up what counts', async () => {
    mountSaveRate();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountSaveRate({
      seed: { subscriptions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody has subscribed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSaveRate({ seed: { subscriptions: [] } });

    const words = await screen.findByText('Nobody has subscribed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSaveRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSaveRate({
    seed = { subscriptions: subscriptionMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RetentionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRetentionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SubscriptionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SaveRateWidget);
    return repository;
  }
});
