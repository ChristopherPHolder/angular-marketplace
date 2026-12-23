import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { providePayoutRepositoryFake } from '@marketplace/entities/payout/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { PaymentAdminStore } from './payment-admin-store';

describe(PaymentAdminStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(paymentMother.build({ status: 'pending' })),
    ).toContainEqual({ value: 'paid', label: 'Mark as paid' });
    expect(store.steps(paymentMother.build({ status: 'refunded' }))).toEqual(
      [],
    );
  });

  it('takes a step and tells others', async () => {
    const { store, paymentFake } = createStore();
    const payment = paymentMother.build({ status: 'pending' });
    paymentFake.setPayments([payment]);

    await expect(store.move(payment, 'paid')).resolves.toMatchObject({
      status: 'paid',
    });

    expect(paymentFake.getPayments()).toMatchObject([{ status: 'paid' }]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'payout.sent' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePaymentRepositoryFake(),
        providePayoutRepositoryFake(),
        provideOrderRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PaymentAdminStore),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
