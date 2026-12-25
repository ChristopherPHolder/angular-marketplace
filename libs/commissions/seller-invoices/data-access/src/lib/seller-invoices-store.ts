import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** What we bill sellers each cycle. */
@Service()
export class SellerInvoicesStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'commissions/seller-invoices';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['open', 'paid', 'cancelled'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
