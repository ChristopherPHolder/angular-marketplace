import { describeKind } from '@marketplace/core/kinds/util';

import type { Invoice } from './invoice';
import { INVOICE_KIND_OPTIONS, INVOICE_STATUSES } from './invoice-options';

/** Everything the shared views, pages, stores and sources know about invoices. */
export const INVOICE_KIND = describeKind<Invoice>({
  name: 'invoice',
  plural: 'invoices',
  label: 'Invoice',
  labelMany: 'Invoices',
  icon: 'receipt',
  title: 'number',
  sort: '-issuedAt',
  search: ['number', 'recipient', 'orderName'],
  statuses: INVOICE_STATUSES,
  way: ['draft', 'open', 'paid'],
  look: {
    subtitle: 'recipient',
    amount: 'total',
    facts: ['total', 'kind', 'dueAt'],
    moment: 'issuedAt',
    highlighted: ['lines', 'total', 'dueAt', 'paidAt'],
  },
  isRecord: true,
  fields: [
    { name: 'number', label: 'Invoice number', kind: 'text', system: true },
    {
      name: 'orderId',
      label: 'Order',
      kind: 'reference',
      optional: true,
      to: 'order',
      nameField: 'orderName',
    },
    { name: 'issuer', label: 'From', kind: 'text' },
    { name: 'recipient', label: 'To', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: INVOICE_KIND_OPTIONS,
    },
    {
      name: 'lines',
      label: 'Items',
      kind: 'items',
      fields: [
        { name: 'text', label: 'Item', kind: 'text' },
        { name: 'quantity', label: 'Quantity', kind: 'number' },
        { name: 'price', label: 'Price', kind: 'money' },
      ],
    },
    { name: 'net', label: 'Before tax', kind: 'money', system: true },
    { name: 'tax', label: 'Tax', kind: 'money', system: true },
    { name: 'total', label: 'Total', kind: 'money', system: true },
    { name: 'taxRate', label: 'Tax rate', kind: 'percentage' },
    { name: 'issuedAt', label: 'Issued', kind: 'date', system: true },
    { name: 'dueAt', label: 'Due', kind: 'date' },
    { name: 'paidAt', label: 'Paid on', kind: 'date', optional: true },
  ],
});
