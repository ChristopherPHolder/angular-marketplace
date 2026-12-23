import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { PurchaseCardsStore } from './purchase-cards-store';

describe(PurchaseCardsStore, () => {
  it('counts the ones that fit', async () => {
    const { store, paymentFake } = createStore();
    paymentFake.setPayments(paymentMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('request-a-card', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'procurement/purchase-cards/request-a-card',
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
        providePaymentRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PurchaseCardsStore),
      api: TestBed.inject(ApiClientFake),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
