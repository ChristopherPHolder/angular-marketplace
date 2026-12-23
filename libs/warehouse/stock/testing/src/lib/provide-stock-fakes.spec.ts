import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { StockItemRepository } from '@marketplace/entities/stock-item/data-access';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { provideStockFakes } from './provide-stock-fakes';

describe(provideStockFakes, () => {
  it('starts with a few stock', async () => {
    TestBed.configureTestingModule({
      providers: [provideStockFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(StockStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideStockFakes({
          stockItems: [stockItemMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(StockItemRepositoryFake).getStockItems(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideStockFakes()] });
    TestBed.inject(StockItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StockItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
