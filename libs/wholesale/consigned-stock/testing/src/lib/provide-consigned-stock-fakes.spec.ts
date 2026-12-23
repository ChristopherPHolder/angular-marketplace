import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ConsignmentRepository } from '@marketplace/entities/consignment/data-access';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
} from '@marketplace/entities/consignment/testing';
import { ConsignedStockStore } from '@marketplace/wholesale/consigned-stock/data-access';
import { provideConsignedStockFakes } from './provide-consigned-stock-fakes';

describe(provideConsignedStockFakes, () => {
  it('starts with a few consignments', async () => {
    TestBed.configureTestingModule({
      providers: [provideConsignedStockFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ConsignedStockStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideConsignedStockFakes({
          consignments: [consignmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ConsignmentRepositoryFake).getConsignments(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideConsignedStockFakes()],
    });
    TestBed.inject(ConsignmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ConsignmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
