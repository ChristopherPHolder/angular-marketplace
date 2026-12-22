import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { CancellationsStore } from './cancellations-store';

describe(CancellationsStore, () => {
  it('counts the ones that fit', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('stops an order, tells why, and says so', async () => {
    const { store, orderFake } = createStore();
    const order = orderMother.build({
      id: 'demo:7',
      number: '1024',
      status: 'paid',
      note: 'Ring twice',
    });
    orderFake.setOrders([order]);

    await store.cancel(order, 'It takes too long');

    expect(orderFake.getOrders()).toMatchObject([
      { status: 'cancelled', note: 'Ring twice\nIt takes too long' },
    ]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'order.cancelled', values: { number: '1024' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideOrderRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CancellationsStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
