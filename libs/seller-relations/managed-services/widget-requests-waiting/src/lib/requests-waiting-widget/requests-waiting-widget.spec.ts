import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  QuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import {
  ManagedServicesSeed,
  provideManagedServicesFakes,
} from '@marketplace/seller-relations/managed-services/testing';
import { RequestsWaitingWidget } from '../requests-waiting-widget/requests-waiting-widget';

describe(RequestsWaitingWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRequestsWaiting({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(quoteMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRequestsWaiting({ label: 'In a tab' });

    await screen.findAllByText(quoteMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Requests waiting' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRequestsWaiting({
      seed: { quotes: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No request is waiting');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRequestsWaiting({ seed: { quotes: [] } });

    const words = await screen.findByText('No request is waiting');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRequestsWaiting({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRequestsWaiting();

    expect(
      (await screen.findAllByText(quoteMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountRequestsWaiting({
    seed = {
      quotes: quoteMother.list(4, {
        status: 'requested',
        createdAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ManagedServicesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideManagedServicesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(QuoteRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RequestsWaitingWidget);
    return repository;
  }
});
