import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideRouteRepositoryFake } from '@marketplace/entities/route/testing';
import { provideShiftRepositoryFake } from '@marketplace/entities/shift/testing';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { provideVehicleRepositoryFake } from '@marketplace/entities/vehicle/testing';
import { FailedDeliveriesStore } from './failed-deliveries-store';

describe(FailedDeliveriesStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(shipmentMother.build({ status: 'preparing' })),
    ).toContainEqual({ value: 'sent', label: 'Mark as sent' });
    expect(store.steps(shipmentMother.build({ status: 'delivered' }))).toEqual(
      [],
    );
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

  it('loads again when it hears something', async () => {
    const { store, shipmentFake } = createStore();
    shipmentFake.setShipments(shipmentMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    shipmentFake.setShipments(shipmentMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'delivery.failed',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('try-again', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'fleet/failed-deliveries/try-again',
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
        provideRouteRepositoryFake(),
        provideUserRepositoryFake(),
        provideShiftRepositoryFake(),
        provideVehicleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FailedDeliveriesStore),
      api: TestBed.inject(ApiClientFake),
      shipmentFake: TestBed.inject(ShipmentRepositoryFake),
    };
  }
});
