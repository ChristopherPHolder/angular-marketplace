import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { PackagesStore } from '@marketplace/platform/packages/data-access';
import { ClientLoader } from '@marketplace/entities/client/data-access';

/** What clients owe. */
@Service()
export class BillingStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'platform/billing';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  protected override readonly leavesTracesIn = [inject(PackagesStore)];
  readonly clients = moreOf(ClientLoader);
  readonly client = oneOf(ClientLoader);
}
