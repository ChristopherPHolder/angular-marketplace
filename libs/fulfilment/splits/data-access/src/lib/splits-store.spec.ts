import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { SplitsStore } from './splits-store';

describe(SplitsStore, () => {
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
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SplitsStore),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
