import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { EscrowStore } from './escrow-store';

describe(EscrowStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(paymentMother.build({ status: 'paid' }))).toContainEqual(
      { value: 'refunded', label: 'Pay it back', isFinal: true },
    );
    expect(store.steps(paymentMother.build({ status: 'pending' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, paymentFake } = createStore();
    const payment = paymentMother.build({ status: 'paid' });
    paymentFake.setPayments([payment]);

    await expect(store.move(payment, 'refunded')).resolves.toMatchObject({
      status: 'refunded',
    });

    expect(paymentFake.getPayments()).toMatchObject([{ status: 'refunded' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePaymentRepositoryFake(),
        provideOrderRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(EscrowStore),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
