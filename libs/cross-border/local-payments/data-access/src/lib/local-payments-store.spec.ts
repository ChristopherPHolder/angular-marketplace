import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { LocalPaymentsStore } from './local-payments-store';

describe(LocalPaymentsStore, () => {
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
      'enable-a-payment-method',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'cross-border/local-payments/enable-a-payment-method',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/cross-border/local-payments/set-method-order';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-method-order'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-method-order', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePaymentRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LocalPaymentsStore),
      api: TestBed.inject(ApiClientFake),
      paymentFake: TestBed.inject(PaymentRepositoryFake),
    };
  }
});
