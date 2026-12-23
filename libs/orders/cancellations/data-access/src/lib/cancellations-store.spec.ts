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

  it('keeps the old ones on screen until the new ones are there', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    orderFake.setOrders(orderMother.list(2));
    store.refresh();
    TestBed.tick();

    expect(page.isLoading()).toBe(true);
    expect(page.value()?.total).toBe(1);
    await expect.poll(() => page.value()?.total).toBe(2);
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
