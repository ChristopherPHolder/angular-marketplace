import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  MarketRepositoryFake,
  marketMother,
  provideMarketRepositoryFake,
} from '@marketplace/entities/market/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { HomeStore } from './home-store';

describe(HomeStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, tradingPlaceFake } = createStore();
    tradingPlaceFake.setMarkets(marketMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.markets(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.markets(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMarketRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HomeStore),
      tradingPlaceFake: TestBed.inject(MarketRepositoryFake),
    };
  }
});
