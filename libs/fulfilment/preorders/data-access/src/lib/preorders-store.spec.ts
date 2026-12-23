import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { PreordersStore } from './preorders-store';

describe(PreordersStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.orders(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.orders(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideOrderRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PreordersStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
