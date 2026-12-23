import type { SupplierPrice } from './supplier-price';
import { SUPPLIER_PRICE_STATUSES } from './supplier-price-options';
import { flag, moment, money, number, object, oneOf, text } from './readers';

const read = object<SupplierPrice>(
  {
    id: text,
    status: oneOf(SUPPLIER_PRICE_STATUSES),
    supplierId: text,
    supplierName: text,
    itemId: text,
    itemName: text,
    price: money,
    minimumQuantity: number,
    deliveryDays: number,
    preferred: flag,
    updatedAt: moment,
  },
  {
    supplierCode: text,
    validUntil: moment,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSupplierPrice(value: unknown): SupplierPrice | undefined {
  return read(value);
}
