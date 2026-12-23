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
  DealDeskSeed,
  provideDealDeskFakes,
} from '@marketplace/quoting/deal-desk/testing';
import { DealsWaitingWidget } from '../deals-waiting-widget/deals-waiting-widget';

describe(DealsWaitingWidget, () => {
  it('shows no more than the market wants', async () => {
    mountDealsWaiting({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(quoteMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountDealsWaiting({ label: 'In a tab' });

    await screen.findAllByText(quoteMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Deals to check' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountDealsWaiting({ seed: { quotes: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No deal waits');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDealsWaiting({ seed: { quotes: [] } });

    const words = await screen.findByText('No deal waits');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDealsWaiting({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDealsWaiting();

    expect(
      (await screen.findAllByText(quoteMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountDealsWaiting({
    seed = {
      quotes: quoteMother.list(4, {
        status: 'requested',
        createdAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DealDeskSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDealDeskFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(QuoteRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DealsWaitingWidget);
    return repository;
  }
});
