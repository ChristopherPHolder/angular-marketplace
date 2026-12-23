import { TestBed } from '@angular/core/testing';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideFreightFakes } from './provide-freight-fakes';

describe(provideFreightFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFreightFakes({
          shipments: [shipmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ShipmentRepositoryFake).getShipments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideFreightFakes()] });
    TestBed.inject(ShipmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShipmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
