import { TestBed } from '@angular/core/testing';
import { StockItemRepository } from '@marketplace/entities/stock-item/data-access';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import { provideAvailabilityPromiseFakes } from './provide-availability-promise-fakes';

describe(provideAvailabilityPromiseFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAvailabilityPromiseFakes({
          stockItems: [stockItemMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(StockItemRepositoryFake).getStockItems(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideAvailabilityPromiseFakes()],
    });
    TestBed.inject(StockItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StockItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
