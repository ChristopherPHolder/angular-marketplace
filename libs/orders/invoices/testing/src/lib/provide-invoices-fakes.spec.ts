import { TestBed } from '@angular/core/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { InvoicesStore } from '@marketplace/orders/invoices/data-access';
import { provideInvoicesFakes } from './provide-invoices-fakes';

describe(provideInvoicesFakes, () => {
  it('starts with a few invoices', async () => {
    TestBed.configureTestingModule({ providers: [provideInvoicesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(InvoicesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideInvoicesFakes({
          invoices: [invoiceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(InvoiceRepositoryFake).getInvoices()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideInvoicesFakes()] });
    TestBed.inject(InvoiceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InvoiceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
