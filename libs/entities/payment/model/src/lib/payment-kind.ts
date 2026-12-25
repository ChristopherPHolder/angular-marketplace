import { describeKind } from '@marketplace/core/kinds/util';

import type { Payment } from './payment';
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  PAYMENT_STATUSES,
} from './payment-options';

/** Everything the shared views, pages, stores and sources know about payments. */
export const PAYMENT_KIND = describeKind<Payment>({
  name: 'payment',
  plural: 'payments',
  label: 'Payment',
  labelMany: 'Payments',
  icon: 'credit-card',
  title: 'reference',
  sort: '-createdAt',
  search: ['reference', 'orderName', 'payerName', 'methodText'],
  statuses: PAYMENT_STATUSES,
  way: ['pending', 'authorized', 'paid'],
  look: {
    subtitle: 'methodText',
    amount: 'amount',
    facts: ['amount', 'method', 'createdAt'],
    moment: 'createdAt',
    highlighted: ['amount', 'refunded', 'methodText'],
  },
  isRecord: true,
  fields: [
    { name: 'reference', label: 'Reference', kind: 'text', system: true },
    {
      name: 'orderId',
      label: 'Order',
      kind: 'reference',
      optional: true,
      to: 'order',
      nameField: 'orderName',
    },
    {
      name: 'payerId',
      label: 'Paid by',
      kind: 'reference',
      to: 'user',
      nameField: 'payerName',
      isOwner: true,
    },
    {
      name: 'purpose',
      label: 'For',
      kind: 'choice',
      options: PAYMENT_PURPOSE_OPTIONS,
    },
    { name: 'amount', label: 'Amount', kind: 'money' },
    {
      name: 'refunded',
      label: 'Refunded',
      kind: 'money',
      optional: true,
      system: true,
    },
    {
      name: 'method',
      label: 'Paid with',
      kind: 'choice',
      options: PAYMENT_METHOD_OPTIONS,
    },
    { name: 'methodText', label: 'Shown as', kind: 'text' },
    {
      name: 'risk',
      label: 'Risk',
      kind: 'percentage',
      system: true,
      isInternal: true,
    },
    { name: 'createdAt', label: 'Started', kind: 'date', system: true },
    {
      name: 'settledAt',
      label: 'Settled',
      kind: 'date',
      optional: true,
      system: true,
      isInternal: true,
    },
  ],
});
