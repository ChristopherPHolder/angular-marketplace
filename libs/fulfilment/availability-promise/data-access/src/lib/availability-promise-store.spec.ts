import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { AvailabilityPromiseStore } from './availability-promise-store';

describe(AvailabilityPromiseStore, () => {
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
    ).toContainEqual({ value: 'checking', label: 'Check it' });
    expect(
      store.steps(stockItemMother.build({ status: 'written-off' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, stockItemFake } = createStore();
    const stockItem = stockItemMother.build({ status: 'available' });
    stockItemFake.setStockItems([stockItem]);

    await expect(store.move(stockItem, 'checking')).resolves.toMatchObject({
      status: 'checking',
    });

    expect(stockItemFake.getStockItems()).toMatchObject([
      { status: 'checking' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('set-safety-stock', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'fulfilment/availability-promise/set-safety-stock',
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
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AvailabilityPromiseStore),
      api: TestBed.inject(ApiClientFake),
      stockItemFake: TestBed.inject(StockItemRepositoryFake),
    };
  }
});
