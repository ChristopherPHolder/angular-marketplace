import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { StatementsStore } from './statements-store';

describe(StatementsStore, () => {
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
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(StatementsStore),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
