import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { StockMovementRepository } from '@marketplace/entities/stock-movement/data-access';
import {
  StockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';
import { MovementsStore } from '@marketplace/warehouse/movements/data-access';
import { provideMovementsFakes } from './provide-movements-fakes';

describe(provideMovementsFakes, () => {
  it('starts with a few stock movements', async () => {
    TestBed.configureTestingModule({
      providers: [provideMovementsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MovementsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMovementsFakes({
          stockMovements: [stockMovementMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(StockMovementRepositoryFake).getStockMovements(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMovementsFakes()] });
    TestBed.inject(StockMovementRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StockMovementRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
