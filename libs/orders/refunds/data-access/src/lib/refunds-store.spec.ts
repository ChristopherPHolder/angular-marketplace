import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { RefundsStore } from './refunds-store';

describe(RefundsStore, () => {
  it('counts the ones that fit', async () => {
    const { store, paymentFake } = createStore();
    paymentFake.setPayments(paymentMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('loads again when it hears something', async () => {
    const { store, paymentFake } = createStore();
    paymentFake.setPayments(paymentMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    paymentFake.setPayments(paymentMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'refund.sent',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('keeps the old ones on screen until the new ones are there', async () => {
    const { store, paymentFake } = createStore();
    paymentFake.setPayments(paymentMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    paymentFake.setPayments(paymentMother.list(2));
    store.refresh();
    TestBed.tick();

    expect(page.isLoading()).toBe(true);
    expect(page.value()?.total).toBe(1);
    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePaymentRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RefundsStore),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
