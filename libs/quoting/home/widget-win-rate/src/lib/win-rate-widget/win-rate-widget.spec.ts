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
import { HomeSeed, provideHomeFakes } from '@marketplace/quoting/home/testing';
import { WinRateWidget } from '../win-rate-widget/win-rate-widget';

describe(WinRateWidget, () => {
  it('adds up what counts', async () => {
    mountWinRate();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountWinRate({ seed: { quotes: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No offer was answered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWinRate({ seed: { quotes: [] } });

    const words = await screen.findByText('No offer was answered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWinRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWinRate({
    seed = { quotes: quoteMother.list(4, { status: 'accepted' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(QuoteRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WinRateWidget);
    return repository;
  }
});
