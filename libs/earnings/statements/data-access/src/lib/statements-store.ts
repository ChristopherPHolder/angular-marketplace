import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';

/** What the bookkeeper needs. */
@Service()
export class StatementsStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'earnings/statements';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly always = { side: 'selling' } as const;
  protected override readonly leavesTracesIn = [inject(BalanceStore)];
}
