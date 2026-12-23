import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideContractRepositoryFake } from '@marketplace/entities/contract/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { BlanketOrdersStore } from './blanket-orders-store';

describe(BlanketOrdersStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(orderMother.build({ status: 'placed' }))).toContainEqual(
      { value: 'cancelled', label: 'Cancel', isFinal: true },
    );
    expect(store.steps(orderMother.build({ status: 'shipped' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, orderFake } = createStore();
    const order = orderMother.build({ status: 'placed' });
    orderFake.setOrders([order]);

    await expect(store.move(order, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(orderFake.getOrders()).toMatchObject([{ status: 'cancelled' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'set-up-a-blanket-order',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'procurement/blanket-orders/set-up-a-blanket-order',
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
        provideContractRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BlanketOrdersStore),
      api: TestBed.inject(ApiClientFake),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
