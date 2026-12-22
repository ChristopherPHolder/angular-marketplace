import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { MarketsStore, NewMarket } from './markets-store';

describe(MarketsStore, () => {
  it('lists a new market as soon as it is open', async () => {
    TestBed.configureTestingModule({ providers: [provideApiClientFake()] });
    const api = TestBed.inject(ApiClientFake);
    const store = TestBed.inject(MarketsStore);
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
});
