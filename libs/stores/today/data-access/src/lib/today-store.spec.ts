import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import { TodayStore } from './today-store';

describe(TodayStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(orderMother.build({ status: 'preparing' })),
    ).toContainEqual({ value: 'ready', label: 'Ready for pickup' });
    expect(store.steps(orderMother.build({ status: 'placed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, orderFake } = createStore();
    const order = orderMother.build({ status: 'preparing' });
    orderFake.setOrders([order]);

    await expect(store.move(order, 'ready')).resolves.toMatchObject({
      status: 'ready',
    });

    expect(orderFake.getOrders()).toMatchObject([{ status: 'ready' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideStoreRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TodayStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
