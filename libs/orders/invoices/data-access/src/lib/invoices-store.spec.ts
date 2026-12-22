import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { InvoicesStore } from './invoices-store';

describe(InvoicesStore, () => {
  it('counts the ones that fit', async () => {
    const { store, invoiceFake } = createStore();
    invoiceFake.setInvoices(invoiceMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideInvoiceRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InvoicesStore),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
