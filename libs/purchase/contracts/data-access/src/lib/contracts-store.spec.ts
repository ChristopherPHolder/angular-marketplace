import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideOfferRepositoryFake } from '@marketplace/entities/offer/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { ContractsStore } from './contracts-store';

describe(ContractsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, orderFake } = createStore();
    orderFake.setOrders(orderMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('sign-a-contract', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'purchase/contracts/sign-a-contract',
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
        provideOfferRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ContractsStore),
      api: TestBed.inject(ApiClientFake),
      orderFake: TestBed.inject(OrderRepositoryFake),
    };
  }
});
