import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { provideStoragePlaceRepositoryFake } from '@marketplace/entities/storage-place/testing';
import { StockStore } from './stock-store';

describe(StockStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(stockItemMother.build({ status: 'available' })),
    ).toContainEqual({ value: 'blocked', label: 'Block', isFinal: true });
    expect(
      store.steps(stockItemMother.build({ status: 'written-off' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, stockItemFake } = createStore();
    const stockItem = stockItemMother.build({ status: 'available' });
    stockItemFake.setStockItems([stockItem]);

    await expect(store.move(stockItem, 'blocked')).resolves.toMatchObject({
      status: 'blocked',
    });

    expect(stockItemFake.getStockItems()).toMatchObject([
      { status: 'blocked' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, stockItemFake } = createStore();
    stockItemFake.setStockItems(stockItemMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    stockItemFake.setStockItems(stockItemMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'recall.started',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'correct-the-stock',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'warehouse/stock/correct-the-stock',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideStockItemRepositoryFake(),
        provideStoragePlaceRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(StockStore),
      api: TestBed.inject(ApiClientFake),
      stockItemFake: TestBed.inject(StockItemRepositoryFake),
    };
  }
});
