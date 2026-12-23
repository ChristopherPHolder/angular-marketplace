import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCoverRepositoryFake } from '@marketplace/entities/cover/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { PremiumsStore } from './premiums-store';

describe(PremiumsStore, () => {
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
        provideCoverRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PremiumsStore),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
