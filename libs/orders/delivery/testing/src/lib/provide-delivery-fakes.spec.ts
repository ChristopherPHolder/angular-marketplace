import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { DeliveryStore } from '@marketplace/orders/delivery/data-access';
import { provideDeliveryFakes } from './provide-delivery-fakes';

describe(provideDeliveryFakes, () => {
  it('starts with a few deliveries', async () => {
    TestBed.configureTestingModule({
      providers: [provideDeliveryFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DeliveryStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryFakes({
          shipments: [shipmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ShipmentRepositoryFake).getShipments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideDeliveryFakes()] });
    TestBed.inject(ShipmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShipmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
