import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { LocalPaymentsStore } from './local-payments-store';

describe(LocalPaymentsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, paymentFake } = createStore();
    paymentFake.setPayments(paymentMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.payments(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.payments(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePaymentRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LocalPaymentsStore),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
