import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { HistoryStore } from './history-store';

describe(HistoryStore, () => {
  it('believes the buyer that it arrived', async () => {
    const { store, orderFake } = createStore();
    const order = orderMother.build({ status: 'ready' });
    orderFake.setOrders([order]);

    await expect(store.confirm(order)).resolves.toMatchObject({
      status: 'delivered',
    });

    expect(orderFake.getOrders()).toMatchObject([{ status: 'delivered' }]);
  });

  it('counts the ones that fit', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders([
      orderMother.build({ id: 'demo:1', status: 'placed' }),
      orderMother.build({ id: 'demo:2', status: 'shipped' }),
      orderMother.build({ id: 'demo:3', status: 'delivered' }),
    ]);

    const open = TestBed.runInInjectionContext(() =>
      store.count({ status: 'placed,shipped' }),
    );

    await expect.poll(open).toBe(2);
  });

  it('loads again when it hears something', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    orderFake.setOrders(orderMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'order.placed',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideListingRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HistoryStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
