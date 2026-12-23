import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { OrderAdminStore } from './order-admin-store';

describe(OrderAdminStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(orderMother.build({ status: 'placed' }))).toContainEqual(
      { value: 'paid', label: 'Mark as paid' },
    );
    expect(store.steps(orderMother.build({ status: 'delivered' }))).toEqual([]);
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideOrderRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(OrderAdminStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
