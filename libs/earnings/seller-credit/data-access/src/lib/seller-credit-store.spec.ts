import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import {
  PayoutRepositoryFake,
  payoutMother,
  providePayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { SellerCreditStore } from './seller-credit-store';

describe(SellerCreditStore, () => {
  it('counts the ones that fit', async () => {
    const { store, payoutFake } = createStore();
    payoutFake.setPayouts(payoutMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'credit-application',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'earnings/seller-credit/credit-application',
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
        providePayoutRepositoryFake(),
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SellerCreditStore),
      api: TestBed.inject(ApiClientFake),
      payoutFake: TestBed.inject(PayoutRepositoryFake),
    };
  }
});
