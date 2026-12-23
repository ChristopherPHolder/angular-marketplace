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
import { provideSubscriptionRepositoryFake } from '@marketplace/entities/subscription/testing';
import { DunningStore } from './dunning-store';

describe(DunningStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(paymentMother.build({ status: 'pending' })),
    ).toContainEqual({ value: 'paid', label: 'Mark as paid' });
    expect(store.steps(paymentMother.build({ status: 'paid' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, paymentFake } = createStore();
    const payment = paymentMother.build({ status: 'pending' });
    paymentFake.setPayments([payment]);

    await expect(store.move(payment, 'paid')).resolves.toMatchObject({
      status: 'paid',
    });

    expect(paymentFake.getPayments()).toMatchObject([{ status: 'paid' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'write-a-dunning-schedule',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'recurring/dunning/write-a-dunning-schedule',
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
        provideSubscriptionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DunningStore),
      api: TestBed.inject(ApiClientFake),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
