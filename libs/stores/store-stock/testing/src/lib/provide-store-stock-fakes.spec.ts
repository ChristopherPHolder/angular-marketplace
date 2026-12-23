import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { StockItemRepository } from '@marketplace/entities/stock-item/data-access';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { StoreStockStore } from '@marketplace/stores/store-stock/data-access';
import { provideStoreStockFakes } from './provide-store-stock-fakes';

describe(provideStoreStockFakes, () => {
  it('starts with a few stock', async () => {
    TestBed.configureTestingModule({
      providers: [provideStoreStockFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(StoreStockStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideStoreStockFakes({
          stockItems: [stockItemMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(StockItemRepositoryFake).getStockItems(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideStoreStockFakes()] });
    TestBed.inject(StockItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StockItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
