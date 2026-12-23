import {
  SupplierPriceLoader,
  SupplierPriceRepository,
} from '@marketplace/entities/supplier-price/data-access';
import {
  SUPPLIER_PRICE_STATUSES,
  SupplierPrice,
  supplierPriceTitle,
} from '@marketplace/entities/supplier-price/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load supplier prices, and what is worth knowing about each. */
export const supplierPriceData = recordData<SupplierPrice>({
  loader: SupplierPriceLoader,
  repository: SupplierPriceRepository,
  label: 'Supplier price',
  failed: 'We couldn’t load the supplier prices',
  titleOf: supplierPriceTitle,
  sort: 'itemName',
  statuses: SUPPLIER_PRICE_STATUSES,
  choices: { status: SUPPLIER_PRICE_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price of one', kind: 'money' },
    { name: 'updatedAt', label: 'Updated', kind: 'date' },
  ],
});
