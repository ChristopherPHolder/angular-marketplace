import { describeKind } from '@marketplace/core/kinds/util';

import type { SupplierPrice } from './supplier-price';
import { SUPPLIER_PRICE_STATUSES } from './supplier-price-options';

/** Everything the shared views, pages, stores and sources know about supplier prices. */
export const SUPPLIER_PRICE_KIND = describeKind<SupplierPrice>({
  name: 'supplier-price',
  plural: 'supplier-prices',
  label: 'Supplier price',
  labelMany: 'Supplier prices',
  icon: 'tag',
  title: '{itemName}, {supplierName}',
  sort: 'itemName',
  search: ['itemName', 'supplierName', 'supplierCode', 'note'],
  statuses: SUPPLIER_PRICE_STATUSES,
  way: ['asked', 'offered', 'agreed', 'ended'],
  look: {
    subtitle: 'supplierName',
    amount: 'price',
    facts: ['price', 'minimumQuantity', 'deliveryDays'],
    text: 'note',
    moment: 'updatedAt',
    highlighted: ['price', 'minimumQuantity', 'preferred'],
  },
  fields: [
    {
      name: 'supplierId',
      label: 'Supplier',
      kind: 'reference',
      to: 'supplier',
      nameField: 'supplierName',
    },
    {
      name: 'itemId',
      label: 'Item',
      kind: 'reference',
      to: 'item',
      nameField: 'itemName',
    },
    {
      name: 'supplierCode',
      label: 'Their item number',
      kind: 'text',
      optional: true,
    },
    { name: 'price', label: 'Price of one', kind: 'money' },
    { name: 'minimumQuantity', label: 'From this many', kind: 'number' },
    {
      name: 'deliveryDays',
      label: 'Delivers within',
      kind: 'number',
      unit: 'day',
    },
    { name: 'preferred', label: 'Buy here first', kind: 'flag' },
    { name: 'validUntil', label: 'Valid until', kind: 'date', optional: true },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
