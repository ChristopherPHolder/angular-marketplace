import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideAddressRepositoryFake } from '@marketplace/entities/address/testing';
import { provideBidRepositoryFake } from '@marketplace/entities/bid/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { CheckoutStore } from './checkout-store';

describe(CheckoutStore, () => {
  it('pays an order that waited, and says so', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/areas/purchase/order-payments';
    const wish = { orderId: 'demo:8', method: 'card' } as const;
    api.onPost(path, orderMother.build({ id: 'demo:8', status: 'paid' }));

    await store.payOrder(wish);

    expect(api.writes).toMatchObject([{ path, body: wish }]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'order.placed' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideOrderRepositoryFake(),
        provideAddressRepositoryFake(),
        provideListingRepositoryFake(),
        provideBidRepositoryFake(),
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CheckoutStore),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
