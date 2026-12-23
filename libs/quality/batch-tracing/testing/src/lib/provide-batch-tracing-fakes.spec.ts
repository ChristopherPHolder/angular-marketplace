import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { StockMovementRepository } from '@marketplace/entities/stock-movement/data-access';
import {
  StockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';
import { provideBatchTracingFakes } from './provide-batch-tracing-fakes';

describe(provideBatchTracingFakes, () => {
  it('starts with a few stock movements', async () => {
    TestBed.configureTestingModule({
      providers: [provideBatchTracingFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BatchTracingStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBatchTracingFakes({
          stockMovements: [stockMovementMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(StockMovementRepositoryFake).getStockMovements(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBatchTracingFakes()] });
    TestBed.inject(StockMovementRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StockMovementRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
