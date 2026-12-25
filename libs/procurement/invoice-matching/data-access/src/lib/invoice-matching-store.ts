import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { PurchaseOrderLoader } from '@marketplace/entities/purchase-order/data-access';

/** Checking invoices against orders and receipts. */
@Service()
export class InvoiceMatchingStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'procurement/invoice-matching';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  readonly purchaseOrders = moreOf(PurchaseOrderLoader);
  readonly purchaseOrder = oneOf(PurchaseOrderLoader);
}
