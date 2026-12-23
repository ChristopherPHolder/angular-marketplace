import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { DispositionStore } from './disposition-store';

describe(DispositionStore, () => {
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
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DispositionStore),
      stockItemFake: TestBed.inject(StockItemRepositoryFake),
    };
  }
});
