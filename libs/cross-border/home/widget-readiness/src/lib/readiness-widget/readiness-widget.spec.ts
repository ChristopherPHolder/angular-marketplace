import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/cross-border/home/testing';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { ReadinessWidget } from '../readiness-widget/readiness-widget';

describe(ReadinessWidget, () => {
  it('adds up what counts', async () => {
    mountReadiness();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountReadiness({ seed: { markets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No markets yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReadiness({ seed: { markets: [] } });

    const words = await screen.findByText('No markets yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReadiness({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountReadiness({
    seed = { markets: marketMother.list(4, { status: 'live' }) },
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
    const repository = TestBed.inject(MarketRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReadinessWidget);
    return repository;
  }
});
