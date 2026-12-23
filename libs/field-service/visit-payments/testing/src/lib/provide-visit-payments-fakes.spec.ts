import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { VisitPaymentsStore } from '@marketplace/field-service/visit-payments/data-access';
import { provideVisitPaymentsFakes } from './provide-visit-payments-fakes';

describe(provideVisitPaymentsFakes, () => {
  it('starts with a few invoices', async () => {
    TestBed.configureTestingModule({
      providers: [provideVisitPaymentsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(VisitPaymentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideVisitPaymentsFakes({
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
      providers: [provideVisitPaymentsFakes()],
    });
    TestBed.inject(InvoiceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InvoiceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
