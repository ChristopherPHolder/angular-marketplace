import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNotificationRepositoryFake } from '@marketplace/entities/notification/testing';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { TrackingStore } from './tracking-store';

describe(TrackingStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, shipmentFake } = createStore();
    shipmentFake.setShipments(shipmentMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.shipments(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.shipments(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideShipmentRepositoryFake(),
        provideNotificationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TrackingStore),
      shipmentFake: TestBed.inject(ShipmentRepositoryFake),
    };
  }
});
