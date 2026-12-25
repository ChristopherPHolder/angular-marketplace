import { describeKind } from '@marketplace/core/kinds/util';

import type { PurchaseOrder } from './purchase-order';
import { PURCHASE_ORDER_STATUSES } from './purchase-order-options';

/** Everything the shared views, pages, stores and sources know about purchase orders. */
export const PURCHASE_ORDER_KIND = describeKind<PurchaseOrder>({
  name: 'purchase-order',
  plural: 'purchase-orders',
  label: 'Purchase order',
  labelMany: 'Purchase orders',
  icon: 'receipt',
  title: 'number',
  sort: '-createdAt',
  search: ['number', 'supplierName', 'orderedByName', 'note'],
  statuses: PURCHASE_ORDER_STATUSES,
  way: [
    'draft',
    'waiting',
    'approved',
    'ordered',
    'partly-received',
    'received',
  ],
  look: {
    subtitle: 'supplierName',
    amount: 'total',
    facts: ['total', 'orderedByName', 'expectedAt'],
    text: 'note',
    moment: 'expectedAt',
    highlighted: ['lines', 'total'],
  },
  fields: [
    { name: 'number', label: 'Order number', kind: 'text', system: true },
    {
      name: 'supplierId',
      label: 'Supplier',
      kind: 'reference',
      to: 'supplier',
      nameField: 'supplierName',
    },
    {
      name: 'orderedById',
      label: 'Ordered by',
      kind: 'reference',
      to: 'user',
      nameField: 'orderedByName',
      isOwner: true,
    },
    {
      name: 'approvedById',
      label: 'Approved by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'approvedByName',
      isOwner: true,
    },
    {
      name: 'lines',
      label: 'Goods',
      kind: 'items',
      fields: [
        {
          name: 'itemId',
          label: 'Item',
          kind: 'reference',
          to: 'item',
          nameField: 'itemName',
        },
        { name: 'quantity', label: 'Ordered', kind: 'number' },
        { name: 'received', label: 'Arrived', kind: 'number' },
        { name: 'price', label: 'Price of one', kind: 'money' },
      ],
    },
    { name: 'total', label: 'Total', kind: 'money', system: true },
    {
      name: 'storeId',
      label: 'Deliver to',
      kind: 'reference',
      optional: true,
      to: 'store',
      nameField: 'storeName',
    },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'answer', label: 'Why not', kind: 'long-text', optional: true },
    { name: 'expectedAt', label: 'Expected', kind: 'date' },
    { name: 'createdAt', label: 'Made', kind: 'date', system: true },
    {
      name: 'receivedAt',
      label: 'Arrived on',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
