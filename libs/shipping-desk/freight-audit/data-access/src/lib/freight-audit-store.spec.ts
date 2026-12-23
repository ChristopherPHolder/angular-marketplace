import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCarrierRepositoryFake } from '@marketplace/entities/carrier/testing';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { FreightAuditStore } from './freight-audit-store';

describe(FreightAuditStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, invoiceFake } = createStore();
    invoiceFake.setInvoices(invoiceMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.invoices(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.invoices(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideInvoiceRepositoryFake(),
        provideCarrierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FreightAuditStore),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
