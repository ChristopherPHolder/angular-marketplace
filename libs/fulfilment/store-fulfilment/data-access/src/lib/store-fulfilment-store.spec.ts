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
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import { StoreFulfilmentStore } from './store-fulfilment-store';

describe(StoreFulfilmentStore, () => {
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
      'reject-a-store-order',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'fulfilment/store-fulfilment/reject-a-store-order',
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
        provideStoreRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(StoreFulfilmentStore),
      api: TestBed.inject(ApiClientFake),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
