import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { AvailabilityPromiseStore } from './availability-promise-store';

describe(AvailabilityPromiseStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, stockItemFake } = createStore();
    stockItemFake.setStockItems(stockItemMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.stockItems(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.stockItems(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideStockItemRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AvailabilityPromiseStore),
      stockItemFake: TestBed.inject(StockItemRepositoryFake),
    };
  }
});
