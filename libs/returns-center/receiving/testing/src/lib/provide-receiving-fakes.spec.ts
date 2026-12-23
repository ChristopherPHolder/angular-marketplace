import { TestBed } from '@angular/core/testing';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideReceivingFakes } from './provide-receiving-fakes';

describe(provideReceivingFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReceivingFakes({
          shipments: [shipmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ShipmentRepositoryFake).getShipments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReceivingFakes()] });
    TestBed.inject(ShipmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShipmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
