import { TestBed } from '@angular/core/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { provideFreightAuditFakes } from './provide-freight-audit-fakes';

describe(provideFreightAuditFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFreightAuditFakes({
          invoices: [invoiceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(InvoiceRepositoryFake).getInvoices()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideFreightAuditFakes()] });
    TestBed.inject(InvoiceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InvoiceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
