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
import { providePurchaseOrderRepositoryFake } from '@marketplace/entities/purchase-order/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { SupplierBillsStore } from './supplier-bills-store';

describe(SupplierBillsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(invoiceMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(store.steps(invoiceMother.build({ status: 'paid' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, invoiceFake } = createStore();
    const invoice = invoiceMother.build({ status: 'draft' });
    invoiceFake.setInvoices([invoice]);

    await expect(store.move(invoice, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(invoiceFake.getInvoices()).toMatchObject([{ status: 'cancelled' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'check-a-supplier-bill',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'purchasing/supplier-bills/check-a-supplier-bill',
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
        provideInvoiceRepositoryFake(),
        providePurchaseOrderRepositoryFake(),
        provideSupplierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SupplierBillsStore),
      api: TestBed.inject(ApiClientFake),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
