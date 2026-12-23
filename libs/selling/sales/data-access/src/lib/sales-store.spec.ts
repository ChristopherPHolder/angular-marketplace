import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { provideClaimRepositoryFake } from '@marketplace/entities/claim/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { SalesStore } from './sales-store';

describe(SalesStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(orderMother.build({ status: 'placed' }))).toContain(
      'cancelled',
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

  it('counts with everything since a day', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders([
      orderMother.build({ id: 'demo:1', placedAt: '2026-05-02T10:00:00Z' }),
      orderMother.build({ id: 'demo:2', placedAt: '2026-04-02T10:00:00Z' }),
    ]);

    const orders = TestBed.runInInjectionContext(() =>
      store.since(() => '2026-05-01'),
    );

    await expect.poll(() => orders.value()).toMatchObject([{ id: 'demo:1' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideOrderRepositoryFake(),
        provideShipmentRepositoryFake(),
        provideClaimRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SalesStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
