import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { ReceivablesStore } from '@marketplace/finance/receivables/data-access';

/** Asking kindly for money that is late. */
@Service()
export class RemindersStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'finance/reminders';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly leavesTracesIn = [inject(ReceivablesStore)];
}
