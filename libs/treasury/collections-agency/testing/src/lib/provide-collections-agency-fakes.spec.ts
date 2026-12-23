import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { CollectionsAgencyStore } from '@marketplace/treasury/collections-agency/data-access';
import { provideCollectionsAgencyFakes } from './provide-collections-agency-fakes';

describe(provideCollectionsAgencyFakes, () => {
  it('starts with a few invoices', async () => {
    TestBed.configureTestingModule({
      providers: [provideCollectionsAgencyFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CollectionsAgencyStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCollectionsAgencyFakes({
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
      providers: [provideCollectionsAgencyFakes()],
    });
    TestBed.inject(InvoiceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InvoiceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
