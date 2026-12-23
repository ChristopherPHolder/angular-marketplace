import { TestBed } from '@angular/core/testing';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideShippingFakes } from './provide-shipping-fakes';

describe(provideShippingFakes, () => {
  it('starts with a few deliveries', async () => {
    TestBed.configureTestingModule({ providers: [provideShippingFakes()] });

    await expect(
      TestBed.inject(ShipmentRepository).list(),
    ).resolves.toMatchObject({ total: 5 });
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideShippingFakes({
          shipments: [shipmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ShipmentRepositoryFake).getShipments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideShippingFakes()] });
    TestBed.inject(ShipmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShipmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
