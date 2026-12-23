import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { IncomingStore } from './incoming-store';

describe(IncomingStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(shipmentMother.build({ status: 'sent' })),
    ).toContainEqual({ value: 'returned', label: 'Send it back' });
    expect(store.steps(shipmentMother.build({ status: 'preparing' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, shipmentFake } = createStore();
    const shipment = shipmentMother.build({ status: 'sent' });
    shipmentFake.setShipments([shipment]);

    await expect(store.move(shipment, 'returned')).resolves.toMatchObject({
      status: 'returned',
    });

    expect(shipmentFake.getShipments()).toMatchObject([{ status: 'returned' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'inspect-a-delivery',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'quality/incoming/inspect-a-delivery',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideShipmentRepositoryFake(),
        provideSupplierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(IncomingStore),
      api: TestBed.inject(ApiClientFake),
      shipmentFake: TestBed.inject(ShipmentRepositoryFake),
    };
  }
});
