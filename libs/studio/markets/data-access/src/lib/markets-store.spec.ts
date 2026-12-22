import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { MarketsStore, NewMarket } from './markets-store';

describe(MarketsStore, () => {
  it('lists a new market as soon as it is open', async () => {
    const { store, api } = createStore();
    api.onGet('markets', [{ market: 'homes' }]);
    const markets = TestBed.runInInjectionContext(() => store.markets());
    await expect.poll(() => markets.value()).toHaveLength(1);

    api.onGet('markets', [{ market: 'homes' }, { market: 'boats' }]);
    await store.create({ market: 'boats', name: 'Boats' } as NewMarket);

    expect(api.writes).toMatchObject([
      { method: 'POST', path: 'markets', body: { market: 'boats' } },
    ]);
    await expect.poll(() => markets.value()).toHaveLength(2);
  });

  it('shows a listing once there is one', async () => {
    const { store, api } = createStore();
    api.onGet('markets/homes/listings', {
      items: [{ id: 'demo:7' }],
      total: 1,
    });

    const pages = TestBed.runInInjectionContext(() => store.previewPages());

    expect(pages().map(({ label }) => label)).toEqual(['Home', 'Search']);
    await expect
      .poll(() => pages().at(-1))
      .toEqual({ label: 'Listing', path: 'listing/details/demo:7' });
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [provideApiClientFake(), provideMarket({ market: 'homes' })],
    });
    return {
      api: TestBed.inject(ApiClientFake),
      store: TestBed.inject(MarketsStore),
    };
  }
});
