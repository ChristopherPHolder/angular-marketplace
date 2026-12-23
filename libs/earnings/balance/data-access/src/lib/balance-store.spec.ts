import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { BalanceStore } from './balance-store';

describe(BalanceStore, () => {
  it('counts the ones that fit', async () => {
    const { store, paymentFake } = createStore();
    paymentFake.setPayments(paymentMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BalanceStore),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
