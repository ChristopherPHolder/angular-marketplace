import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CurrenciesSeed,
  provideCurrenciesFakes,
} from '@marketplace/contract-pricing/currencies/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { NextRefreshWidget } from '../next-refresh-widget/next-refresh-widget';

describe(NextRefreshWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountNextRefresh({ seed: { markets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No market is live');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextRefresh({ seed: { markets: [] } });

    const words = await screen.findByText('No market is live');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextRefresh({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextRefresh();

    expect(
      (await screen.findAllByText(marketMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNextRefresh({
    seed = { markets: marketMother.list(4, { status: 'live' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CurrenciesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCurrenciesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MarketRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextRefreshWidget);
    return repository;
  }
});
