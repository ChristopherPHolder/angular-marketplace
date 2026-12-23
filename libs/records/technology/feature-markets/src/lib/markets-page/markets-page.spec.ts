import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { marketTitle } from '@marketplace/entities/market/model';
import {
  marketMother,
  provideMarketRepositoryFake,
  MarketRepositoryFake,
} from '@marketplace/entities/market/testing';
import { MarketsPage } from './markets-page';

describe(MarketsPage, () => {
  it('shows what there is', async () => {
    const one = marketMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMarketRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(MarketRepositoryFake).setMarkets([one]);
    TestBed.createComponent(MarketsPage);

    expect(
      (await screen.findAllByText(marketTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
