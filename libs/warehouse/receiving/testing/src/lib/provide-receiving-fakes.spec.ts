import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PurchaseOrderRepository } from '@marketplace/entities/purchase-order/data-access';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import { ReceivingStore } from '@marketplace/warehouse/receiving/data-access';
import { provideReceivingFakes } from './provide-receiving-fakes';

describe(provideReceivingFakes, () => {
  it('starts with a few purchase orders', async () => {
    TestBed.configureTestingModule({
      providers: [provideReceivingFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReceivingStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReceivingFakes({
          purchaseOrders: [purchaseOrderMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(PurchaseOrderRepositoryFake).getPurchaseOrders(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReceivingFakes()] });
    TestBed.inject(PurchaseOrderRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PurchaseOrderRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
