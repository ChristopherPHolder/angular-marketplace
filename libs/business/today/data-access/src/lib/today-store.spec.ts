import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { TodayStore } from './today-store';

describe(TodayStore, () => {
  it('counts the ones that fit', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCompanyRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TodayStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
