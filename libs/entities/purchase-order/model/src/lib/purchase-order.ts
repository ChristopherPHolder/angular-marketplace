import type { Money } from '@marketplace/toolkit/money';
import type { PurchaseOrderStatus } from './purchase-order-options';

export interface PurchaseOrderLine {
  readonly itemId: string;
  readonly itemName: string;
  readonly quantity: number;
  readonly received: number;
  readonly price: Money;
}

/** One purchase order, whichever source it comes from. */
export interface PurchaseOrder {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PurchaseOrderStatus;
  readonly number: string;
  readonly supplierId: string;
  readonly supplierName: string;
  readonly orderedById: string;
  readonly orderedByName: string;
  readonly approvedById?: string;
  readonly approvedByName?: string;
  readonly lines: readonly PurchaseOrderLine[];
  readonly total: Money;
  readonly storeId?: string;
  readonly storeName?: string;
  readonly note?: string;
  readonly answer?: string;
  readonly expectedAt: string;
  readonly createdAt: string;
  readonly receivedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PurchaseOrderDraft = Omit<
  PurchaseOrder,
  | 'id'
  | 'number'
  | 'supplierName'
  | 'orderedByName'
  | 'approvedByName'
  | 'total'
  | 'storeName'
  | 'createdAt'
  | 'receivedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: PurchaseOrderStatus;
};
