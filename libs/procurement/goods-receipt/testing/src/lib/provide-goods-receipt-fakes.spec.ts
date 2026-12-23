import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import { provideGoodsReceiptFakes } from './provide-goods-receipt-fakes';

describe(provideGoodsReceiptFakes, () => {
  it('starts with a few deliveries', async () => {
    TestBed.configureTestingModule({
      providers: [provideGoodsReceiptFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(GoodsReceiptStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideGoodsReceiptFakes({
          shipments: [shipmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ShipmentRepositoryFake).getShipments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideGoodsReceiptFakes()] });
    TestBed.inject(ShipmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShipmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
