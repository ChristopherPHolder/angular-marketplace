import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { CircularStore } from './circular-store';

describe(CircularStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(orderMother.build({ status: 'placed' }))).toContainEqual(
      { value: 'paid', label: 'Mark as paid' },
    );
    expect(store.steps(orderMother.build({ status: 'shipped' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, orderFake } = createStore();
    const order = orderMother.build({ status: 'placed' });
    orderFake.setOrders([order]);

    await expect(store.move(order, 'paid')).resolves.toMatchObject({
      status: 'paid',
    });

    expect(orderFake.getOrders()).toMatchObject([{ status: 'paid' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'make-a-trade-in-offer',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'sustainability/circular/make-a-trade-in-offer',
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
        provideItemRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CircularStore),
      api: TestBed.inject(ApiClientFake),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
