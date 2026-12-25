import { describeKind } from '@marketplace/core/kinds/util';

import type { Order } from './order';
import { ORDER_DELIVERY_MODE_OPTIONS, ORDER_STATUSES } from './order-options';

/** Everything the shared views, pages, stores and sources know about orders. */
export const ORDER_KIND = describeKind<Order>({
  name: 'order',
  plural: 'orders',
  label: 'Order',
  labelMany: 'Orders',
  icon: 'package',
  title: 'number',
  sort: '-placedAt',
  search: ['number', 'buyerName', 'sellerName', 'lines'],
  statuses: ORDER_STATUSES,
  way: ['placed', 'paid', 'preparing', 'shipped', 'delivered'],
  look: {
    subtitle: 'sellerName',
    amount: 'total',
    facts: ['total', 'buyerName', 'placedAt'],
    text: 'note',
    moment: 'placedAt',
    highlighted: ['lines', 'total'],
  },
  isRecord: true,
  emptyHint: 'Your first order will show up here.',
  fields: [
    { name: 'number', label: 'Order number', kind: 'text', system: true },
    {
      name: 'buyerId',
      label: 'Buyer',
      kind: 'reference',
      to: 'user',
      nameField: 'buyerName',
      isOwner: true,
    },
    {
      name: 'sellerId',
      label: 'Seller',
      kind: 'reference',
      to: 'seller',
      nameField: 'sellerName',
      home: 'listing/sellers',
    },
    {
      name: 'lines',
      label: 'Items',
      kind: 'items',
      fields: [
        {
          name: 'listingId',
          label: 'Listing',
          kind: 'reference',
          to: 'listing',
          nameField: 'listingName',
          home: 'listing/details',
        },
        { name: 'quantity', label: 'Quantity', kind: 'number' },
        { name: 'price', label: 'Price', kind: 'money' },
        { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
      ],
    },
    { name: 'subtotal', label: 'Items', kind: 'money', system: true },
    { name: 'delivery', label: 'Delivery', kind: 'money', system: true },
    { name: 'tax', label: 'Of which tax', kind: 'money', system: true },
    { name: 'total', label: 'Total', kind: 'money', system: true },
    {
      name: 'addressId',
      label: 'Delivered to',
      kind: 'reference',
      to: 'address',
      nameField: 'addressName',
    },
    {
      name: 'deliveryMode',
      label: 'Handover',
      kind: 'choice',
      options: ORDER_DELIVERY_MODE_OPTIONS,
    },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'placedAt', label: 'Ordered', kind: 'date', system: true },
    {
      name: 'expectedAt',
      label: 'Arrives',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
