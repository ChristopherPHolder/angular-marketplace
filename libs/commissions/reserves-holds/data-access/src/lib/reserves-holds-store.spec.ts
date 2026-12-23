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
import { provideSellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { ReservesHoldsStore } from './reserves-holds-store';

describe(ReservesHoldsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(paymentMother.build({ status: 'paid' }))).toContainEqual(
      { value: 'disputed', label: 'Dispute it' },
    );
    expect(store.steps(paymentMother.build({ status: 'pending' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, paymentFake } = createStore();
    const payment = paymentMother.build({ status: 'paid' });
    paymentFake.setPayments([payment]);

    await expect(store.move(payment, 'disputed')).resolves.toMatchObject({
      status: 'disputed',
    });

    expect(paymentFake.getPayments()).toMatchObject([{ status: 'disputed' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('set-a-reserve', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'commissions/reserves-holds/set-a-reserve',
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
        provideSellerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReservesHoldsStore),
      api: TestBed.inject(ApiClientFake),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
