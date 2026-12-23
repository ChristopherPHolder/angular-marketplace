import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { DeliveryStore } from './delivery-store';

describe(DeliveryStore, () => {
  it('counts the ones that fit', async () => {
    const { store, shipmentFake } = createStore();
    shipmentFake.setShipments(shipmentMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('loads again when it hears something', async () => {
    const { store, shipmentFake } = createStore();
    shipmentFake.setShipments(shipmentMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    shipmentFake.setShipments(shipmentMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'order.shipped',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/orders/delivery/delivery-preferences';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('delivery-preferences'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('delivery-preferences', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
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
      store: TestBed.inject(DeliveryStore),
      api: TestBed.inject(ApiClientFake),
      shipmentFake: TestBed.inject(ShipmentRepositoryFake),
    };
  }
});
