import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  MarketRepositoryFake,
  marketMother,
  provideMarketRepositoryFake,
} from '@marketplace/entities/market/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { ExperimentsStore } from './experiments-store';

describe(ExperimentsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, tradingMarketFake } = createStore();
    tradingMarketFake.setMarkets(marketMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, tradingMarketFake } = createStore();
    tradingMarketFake.setMarkets(marketMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/studio/experiments/experiments';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('experiments'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('experiments', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideMarketRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ExperimentsStore),
      api: TestBed.inject(ApiClientFake),
      tradingMarketFake: TestBed.inject(MarketRepositoryFake),
    };
  }
});
