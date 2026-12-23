import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import { provideTillRepositoryFake } from '@marketplace/entities/till/testing';
import { CounterStore } from './counter-store';

describe(CounterStore, () => {
  it('counts the ones that fit', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('take-a-payment', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'stores/counter/take-a-payment',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideOrderRepositoryFake(),
        providePaymentRepositoryFake(),
        provideListingRepositoryFake(),
        provideTillRepositoryFake(),
        provideStoreRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CounterStore),
      api: TestBed.inject(ApiClientFake),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
