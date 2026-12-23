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
import { TaxReportsStore } from './tax-reports-store';

describe(TaxReportsStore, () => {
  it('counts the ones that fit', async () => {
    const { store, invoiceFake } = createStore();
    invoiceFake.setInvoices(invoiceMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/earnings/tax-reports/tax-details';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('tax-details'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('tax-details', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideInvoiceRepositoryFake(),
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TaxReportsStore),
      api: TestBed.inject(ApiClientFake),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
