import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';

/** Money others still owe. */
@Service()
export class ReceivablesStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'finance/receivables';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'overdue', 'cancelled'] as const;
  protected override readonly hears = ['sale.settled'];
}
