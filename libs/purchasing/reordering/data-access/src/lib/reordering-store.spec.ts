import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { providePurchaseOrderRepositoryFake } from '@marketplace/entities/purchase-order/testing';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { ReorderingStore } from './reordering-store';

describe(ReorderingStore, () => {
  it('lists again after something was removed', async () => {
    const { store, stockItemFake } = createStore();
    stockItemFake.setStockItems(stockItemMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, stockItemFake } = createStore();
    stockItemFake.setStockItems(stockItemMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('loads again when it hears something', async () => {
    const { store, stockItemFake } = createStore();
    stockItemFake.setStockItems(stockItemMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    stockItemFake.setStockItems(stockItemMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'stock.low',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/purchasing/reordering/reorder-rules';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('reorder-rules'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('reorder-rules', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideStockItemRepositoryFake(),
        provideSupplierRepositoryFake(),
        providePurchaseOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReorderingStore),
      api: TestBed.inject(ApiClientFake),
      stockItemFake: TestBed.inject(StockItemRepositoryFake),
    };
  }
});
