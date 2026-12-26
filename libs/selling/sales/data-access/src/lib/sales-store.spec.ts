import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { provideClaimRepositoryFake } from '@marketplace/entities/claim/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { SalesStore } from './sales-store';

describe(SalesStore, () => {
  it('counts with everything since a day', async () => {
    const { store, orderFake } = createStore();
    orderFake.set([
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
