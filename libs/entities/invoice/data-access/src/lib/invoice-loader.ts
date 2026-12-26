import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Invoice } from '@marketplace/entities/invoice/model';
import { InvoiceRepository } from './invoice-repository';

/** Loads invoices for a page, and follows what is asked for. */
@Service()
export class InvoiceLoader extends KindLoader<Invoice> {
  protected readonly repository = inject(InvoiceRepository);
}
