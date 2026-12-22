import { TestBed } from '@angular/core/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketMother } from './market-mother';
import { provideMarket, useMarket } from './provide-market';

describe(provideMarket, () => {
  it('starts the test in a market', () => {
    TestBed.configureTestingModule({
      providers: [provideMarket(marketMother.homes({ currency: 'CHF' }))],
    });

    expect(getMarket()).toMatchObject({
      market: 'homes',
      name: 'Hearth',
      currency: 'CHF',
    });
  });

  it('fills in the defaults around a single setting', () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ modules: ['purchase/bag'] })],
    });

    expect(getMarket()).toMatchObject({
      language: 'en',
      modules: ['purchase/bag'],
    });
  });

  it('can change the market during a test', () => {
    TestBed.configureTestingModule({
      providers: [provideMarket(marketMother.homes())],
    });

    useMarket(marketMother.sneakers());

    expect(getMarket()).toMatchObject({ market: 'sneakers' });
  });

  function getMarket() {
    return TestBed.inject(MarketStore).configuration();
  }
});
