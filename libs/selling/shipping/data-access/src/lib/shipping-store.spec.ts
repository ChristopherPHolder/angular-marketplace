import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { ShippingStore } from './shipping-store';

const LABELS = 'markets/wheels/areas/selling/labels';

describe(ShippingStore, () => {
  it('asks only for the labels of these orders', async () => {
    const { store, api } = openStore();

    const labels = TestBed.runInInjectionContext(() =>
      store.labels(() => 'demo:1,demo:2'),
    );

    await expect
      .poll(() => labels.value())
      .toEqual({
        labels: [],
        notPacked: [],
      });
    expect(api.reads).toMatchObject([
      { path: LABELS, params: { orders: 'demo:1,demo:2' } },
    ]);
  });

  it('counts what waits, and counts again once it left', async () => {
    const { store, shipments } = openStore();
    const count = TestBed.runInInjectionContext(() => store.waitingCount());
    await expect.poll(count).toBe(1);

    await store.handOver([{ shipmentId: 'demo:1' } as never]);

    await expect.poll(count).toBe(0);
    expect(shipments.getShipments()).toMatchObject([
      { status: 'sent', sentAt: expect.any(String) },
    ]);
  });

  it('starts packing what was only paid', async () => {
    const { store } = openStore();
    const orders = TestBed.inject(OrderRepositoryFake);
    orders.setOrders([orderMother.build({ id: 'demo:7', status: 'paid' })]);

    await store.pack([{ id: 'demo:7', number: 'A-7' }]);

    expect(orders.getOrders()).toMatchObject([{ status: 'preparing' }]);
  });

  function openStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', name: 'Wheels' }),
        provideApiClientFake(),
        provideOrderRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(LABELS, {
      labels: [],
      notPacked: [],
    });
    const shipments = TestBed.inject(ShipmentRepositoryFake);
    shipments.setShipments([
      shipmentMother.build({
        id: 'demo:1',
        status: 'preparing',
        direction: 'outbound',
      }),
    ]);
    return { store: TestBed.inject(ShippingStore), api, shipments };
  }
});
