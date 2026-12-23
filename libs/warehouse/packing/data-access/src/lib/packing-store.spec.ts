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
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { PackingStore } from './packing-store';

describe(PackingStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(orderMother.build({ status: 'paid' }))).toContainEqual({
      value: 'preparing',
      label: 'Start preparing',
    });
    expect(store.steps(orderMother.build({ status: 'placed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, orderFake } = createStore();
    const order = orderMother.build({ status: 'paid' });
    orderFake.setOrders([order]);

    await expect(store.move(order, 'preparing')).resolves.toMatchObject({
      status: 'preparing',
    });

    expect(orderFake.getOrders()).toMatchObject([{ status: 'preparing' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('pack-an-order', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'warehouse/packing/pack-an-order',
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
        provideOrderRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PackingStore),
      api: TestBed.inject(ApiClientFake),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
