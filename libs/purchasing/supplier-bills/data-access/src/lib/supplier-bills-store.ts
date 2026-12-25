import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { PurchaseOrdersStore } from '@marketplace/purchasing/purchase-orders/data-access';
import { PurchaseOrderLoader } from '@marketplace/entities/purchase-order/data-access';

/** What suppliers charge. */
@Service()
export class SupplierBillsStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'purchasing/supplier-bills';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  protected override readonly leavesTracesIn = [inject(PurchaseOrdersStore)];
  readonly purchaseOrders = moreOf(PurchaseOrderLoader);
  readonly purchaseOrder = oneOf(PurchaseOrderLoader);
}
