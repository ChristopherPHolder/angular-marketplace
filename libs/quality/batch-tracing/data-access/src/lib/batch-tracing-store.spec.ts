import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  StockMovementRepositoryFake,
  provideStockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';
import { BatchTracingStore } from './batch-tracing-store';

describe(BatchTracingStore, () => {
  it('lists again after something was removed', async () => {
    const { store, stockMovementFake } = createStore();
    stockMovementFake.setStockMovements(stockMovementMother.list(3));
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
      store.steps(stockMovementMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'done', label: 'Mark as done' });
    expect(store.steps(stockMovementMother.build({ status: 'done' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, stockMovementFake } = createStore();
    const stockMovement = stockMovementMother.build({ status: 'planned' });
    stockMovementFake.setStockMovements([stockMovement]);

    await expect(store.move(stockMovement, 'done')).resolves.toMatchObject({
      status: 'done',
    });

    expect(stockMovementFake.getStockMovements()).toMatchObject([
      { status: 'done' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('register-a-batch', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'quality/batch-tracing/register-a-batch',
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
        provideStockMovementRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BatchTracingStore),
      api: TestBed.inject(ApiClientFake),
      stockMovementFake: TestBed.inject(StockMovementRepositoryFake),
    };
  }
});
