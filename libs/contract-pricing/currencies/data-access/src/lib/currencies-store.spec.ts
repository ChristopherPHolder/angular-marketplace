import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  PriceListRepositoryFake,
  priceListMother,
  providePriceListRepositoryFake,
} from '@marketplace/entities/price-list/testing';
import { CurrenciesStore } from './currencies-store';

describe(CurrenciesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, priceListFake } = createStore();
    priceListFake.setPriceLists(priceListMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, priceListFake } = createStore();
    priceListFake.setPriceLists(priceListMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'add-a-currency-price-book',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'contract-pricing/currencies/add-a-currency-price-book',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/contract-pricing/currencies/set-rounding-rules';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-rounding-rules'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-rounding-rules', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePriceListRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CurrenciesStore),
      api: TestBed.inject(ApiClientFake),
      priceListFake: TestBed.inject(PriceListRepositoryFake),
    };
  }
});
