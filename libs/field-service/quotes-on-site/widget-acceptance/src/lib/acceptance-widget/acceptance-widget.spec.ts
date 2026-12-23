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
  QuotesOnSiteSeed,
  provideQuotesOnSiteFakes,
} from '@marketplace/field-service/quotes-on-site/testing';
import { AcceptanceWidget } from '../acceptance-widget/acceptance-widget';

describe(AcceptanceWidget, () => {
  it('adds up what counts', async () => {
    mountAcceptance();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountAcceptance({ seed: { quotes: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No quotes yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAcceptance({ seed: { quotes: [] } });

    const words = await screen.findByText('No quotes yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAcceptance({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAcceptance({
    seed = { quotes: quoteMother.list(4, { status: 'accepted' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: QuotesOnSiteSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQuotesOnSiteFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(QuoteRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AcceptanceWidget);
    return repository;
  }
});
