import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { VisitPaymentsStore } from './visit-payments-store';

describe(VisitPaymentsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(invoiceMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'open', label: 'Open again' });
    expect(store.steps(invoiceMother.build({ status: 'paid' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, invoiceFake } = createStore();
    const invoice = invoiceMother.build({ status: 'draft' });
    invoiceFake.setInvoices([invoice]);

    await expect(store.move(invoice, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(invoiceFake.getInvoices()).toMatchObject([{ status: 'open' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'take-payment-on-site',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'field-service/visit-payments/take-payment-on-site',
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
        provideInvoiceRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(VisitPaymentsStore),
      api: TestBed.inject(ApiClientFake),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
