import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Invoice,
  InvoiceDraft,
  INVOICE_KIND,
} from '@marketplace/entities/invoice/model';

/** The invoices of the current market, from our own backend. */
@Service()
export class InvoiceRepository extends KindRepository<Invoice, InvoiceDraft> {
  readonly kind = INVOICE_KIND;
}
