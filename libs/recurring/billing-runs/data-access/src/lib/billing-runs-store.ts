import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { SubscriptionLoader } from '@marketplace/entities/subscription/data-access';

/** Creating many invoices at once, on schedule. */
@Service()
export class BillingRunsStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'recurring/billing-runs';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  readonly subscriptions = moreOf(SubscriptionLoader);
  readonly subscription = oneOf(SubscriptionLoader);
}
