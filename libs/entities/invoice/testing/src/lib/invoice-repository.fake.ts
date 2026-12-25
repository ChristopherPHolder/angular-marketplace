import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  Invoice,
  InvoiceDraft,
  INVOICE_KIND,
} from '@marketplace/entities/invoice/model';
import { invoiceMother } from './invoice.mother';

/** Keeps invoices in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class InvoiceRepositoryFake extends KindRepositoryFake<
  Invoice,
  InvoiceDraft
> {
  readonly kind = INVOICE_KIND;
  protected readonly mother = invoiceMother;
}

export function provideInvoiceRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    InvoiceRepositoryFake,
    { provide: InvoiceRepository, useExisting: InvoiceRepositoryFake },
  ]);
}
