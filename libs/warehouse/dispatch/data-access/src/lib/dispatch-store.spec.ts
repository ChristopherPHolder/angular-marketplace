import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { DispatchStore } from './dispatch-store';

describe(DispatchStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(shipmentMother.build({ status: 'preparing' })),
    ).toContainEqual({ value: 'sent', label: 'Mark as sent' });
    expect(store.steps(shipmentMother.build({ status: 'sent' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, shipmentFake } = createStore();
    const shipment = shipmentMother.build({ status: 'preparing' });
    shipmentFake.setShipments([shipment]);

    await expect(store.move(shipment, 'sent')).resolves.toMatchObject({
      status: 'sent',
    });

    expect(shipmentFake.getShipments()).toMatchObject([{ status: 'sent' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'hand-over-to-a-carrier',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'warehouse/dispatch/hand-over-to-a-carrier',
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
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DispatchStore),
      api: TestBed.inject(ApiClientFake),
      shipmentFake: TestBed.inject(ShipmentRepositoryFake),
    };
  }
});
