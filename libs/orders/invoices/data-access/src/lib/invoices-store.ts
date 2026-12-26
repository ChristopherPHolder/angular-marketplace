import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** What belongs in the books. */
@Service()
export class InvoicesStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'orders/invoices';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly always = { side: 'buying' } as const;
  readonly orders = moreOf(OrderLoader, { side: 'buying' });
  readonly order = oneOf(OrderLoader);
}
