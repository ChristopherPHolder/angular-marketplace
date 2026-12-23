import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideApprovalRuleRepositoryFake } from '@marketplace/entities/approval-rule/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { PaymentApprovalsStore } from './payment-approvals-store';

describe(PaymentApprovalsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(paymentMother.build({ status: 'pending' })),
    ).toContainEqual({ value: 'authorized', label: 'Approve' });
    expect(store.steps(paymentMother.build({ status: 'paid' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, paymentFake } = createStore();
    const payment = paymentMother.build({ status: 'pending' });
    paymentFake.setPayments([payment]);

    await expect(store.move(payment, 'authorized')).resolves.toMatchObject({
      status: 'authorized',
    });

    expect(paymentFake.getPayments()).toMatchObject([{ status: 'authorized' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'create-a-payment-batch',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'treasury/payment-approvals/create-a-payment-batch',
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
        provideApprovalRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PaymentApprovalsStore),
      api: TestBed.inject(ApiClientFake),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
