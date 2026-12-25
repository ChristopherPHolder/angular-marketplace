import { describeKind } from '@marketplace/core/kinds/util';

import type { StockItem } from './stock-item';
import { STOCK_ITEM_STATUSES } from './stock-item-options';

/** Everything the shared views, pages, stores and sources know about stock. */
export const STOCK_ITEM_KIND = describeKind<StockItem>({
  name: 'stock-item',
  plural: 'stock-items',
  label: 'Stock item',
  labelMany: 'Stock',
  icon: 'package',
  title: 'itemName',
  sort: 'itemName',
  search: ['itemName', 'itemNumber', 'placeName', 'storeName', 'batch'],
  statuses: STOCK_ITEM_STATUSES,
  look: {
    subtitle: 'placeName',
    facts: ['quantity', 'reserved', 'onOrder'],
    moment: 'updatedAt',
    highlighted: ['quantity', 'onOrder'],
  },
  fields: [
    {
      name: 'itemId',
      label: 'Item',
      kind: 'reference',
      to: 'item',
      nameField: 'itemName',
    },
    { name: 'itemNumber', label: 'Item number', kind: 'text', system: true },
    {
      name: 'placeId',
      label: 'Place',
      kind: 'reference',
      to: 'storage-place',
      nameField: 'placeName',
    },
    {
      name: 'storeId',
      label: 'Store',
      kind: 'reference',
      optional: true,
      to: 'store',
      nameField: 'storeName',
    },
    { name: 'quantity', label: 'In stock', kind: 'number' },
    { name: 'reserved', label: 'Promised', kind: 'number', system: true },
    { name: 'onOrder', label: 'On its way', kind: 'number', system: true },
    { name: 'reorderAt', label: 'Reorder at', kind: 'number' },
    { name: 'reorderTo', label: 'Fill up to', kind: 'number' },
    { name: 'unitCost', label: 'Cost of one', kind: 'money' },
    { name: 'batch', label: 'Batch', kind: 'text', optional: true },
    { name: 'bestBefore', label: 'Best before', kind: 'date', optional: true },
    {
      name: 'countedAt',
      label: 'Last counted',
      kind: 'date',
      optional: true,
      system: true,
    },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
