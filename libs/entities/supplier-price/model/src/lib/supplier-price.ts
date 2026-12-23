import type { Money } from '@marketplace/toolkit/money';
import type { SupplierPriceStatus } from './supplier-price-options';

/** One supplier price, whichever source it comes from. */
export interface SupplierPrice {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SupplierPriceStatus;
  readonly supplierId: string;
  readonly supplierName: string;
  readonly itemId: string;
  readonly itemName: string;
  readonly supplierCode?: string;
  readonly price: Money;
  readonly minimumQuantity: number;
  /** In days. */
  readonly deliveryDays: number;
  readonly preferred: boolean;
  readonly validUntil?: string;
  readonly note?: string;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SupplierPriceDraft = Omit<
  SupplierPrice,
  'id' | 'supplierName' | 'itemName' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `asked`. */
  readonly status?: SupplierPriceStatus;
};
