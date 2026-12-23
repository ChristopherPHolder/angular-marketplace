import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { SupplierBillsStore } from '@marketplace/purchasing/supplier-bills/data-access';
import { provideSupplierBillsFakes } from './provide-supplier-bills-fakes';

describe(provideSupplierBillsFakes, () => {
  it('starts with a few invoices', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierBillsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierBillsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSupplierBillsFakes({
          invoices: [invoiceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(InvoiceRepositoryFake).getInvoices()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideSupplierBillsFakes()],
    });
    TestBed.inject(InvoiceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InvoiceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
