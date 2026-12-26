import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { StatementsStore } from '@marketplace/earnings/statements/data-access';

/** What the tax office needs. */
@Service()
export class TaxReportsStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'earnings/tax-reports';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly always = { side: 'selling' } as const;
  protected override readonly leavesTracesIn = [inject(StatementsStore)];
}
