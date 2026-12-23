import { TestBed } from '@angular/core/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { ReceivablesStore } from '@marketplace/finance/receivables/data-access';
import { provideReceivablesFakes } from './provide-receivables-fakes';

describe(provideReceivablesFakes, () => {
  it('starts with a few invoices', async () => {
    TestBed.configureTestingModule({ providers: [provideReceivablesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReceivablesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReceivablesFakes({
          invoices: [invoiceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(InvoiceRepositoryFake).getInvoices()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReceivablesFakes()] });
    TestBed.inject(InvoiceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InvoiceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
