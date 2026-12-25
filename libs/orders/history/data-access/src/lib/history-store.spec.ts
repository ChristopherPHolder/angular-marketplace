import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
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
    orderFake.set([order]);

    await expect(store.confirm(order)).resolves.toMatchObject({
      status: 'delivered',
    });

    expect(orderFake.all()).toMatchObject([{ status: 'delivered' }]);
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
