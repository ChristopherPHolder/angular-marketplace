import { TestBed } from '@angular/core/testing';
import { StatementsStore } from '@marketplace/earnings/statements/data-access';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { provideStatementsFakes } from './provide-statements-fakes';

describe(provideStatementsFakes, () => {
  it('starts with a few invoices', async () => {
    TestBed.configureTestingModule({ providers: [provideStatementsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(StatementsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideStatementsFakes({
          invoices: [invoiceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(InvoiceRepositoryFake).getInvoices()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideStatementsFakes()] });
    TestBed.inject(InvoiceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InvoiceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
