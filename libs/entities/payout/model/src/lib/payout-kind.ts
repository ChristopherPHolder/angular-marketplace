import { describeKind } from '@marketplace/core/kinds/util';

import type { Payout } from './payout';
import { PAYOUT_SPEED_OPTIONS, PAYOUT_STATUSES } from './payout-options';

/** Everything the shared views, pages, stores and sources know about payouts. */
export const PAYOUT_KIND = describeKind<Payout>({
  name: 'payout',
  plural: 'payouts',
  label: 'Payout',
  labelMany: 'Payouts',
  icon: 'wallet',
  title: 'reference',
  sort: '-createdAt',
  search: ['reference', 'sellerName', 'accountText'],
  statuses: PAYOUT_STATUSES,
  way: ['scheduled', 'sent', 'paid'],
  look: {
    subtitle: 'sellerName',
    amount: 'amount',
    facts: ['amount', 'orders', 'arrivesAt'],
    moment: 'arrivesAt',
    highlighted: ['gross', 'fees', 'amount'],
  },
  isRecord: true,
  fields: [
    { name: 'reference', label: 'Reference', kind: 'text', system: true },
    {
      name: 'sellerId',
      label: 'Paid to',
      kind: 'reference',
      to: 'seller',
      nameField: 'sellerName',
      home: 'listing/sellers',
    },
    { name: 'gross', label: 'Sales', kind: 'money' },
    { name: 'fees', label: 'Fees', kind: 'money', system: true },
    { name: 'amount', label: 'Paid out', kind: 'money', system: true },
    { name: 'orders', label: 'Orders', kind: 'number', system: true },
    { name: 'accountText', label: 'Account', kind: 'text' },
    {
      name: 'speed',
      label: 'Speed',
      kind: 'choice',
      options: PAYOUT_SPEED_OPTIONS,
    },
    { name: 'from', label: 'Sales from', kind: 'date' },
    { name: 'to', label: 'Sales until', kind: 'date' },
    { name: 'createdAt', label: 'Created', kind: 'date', system: true },
    { name: 'arrivesAt', label: 'Arrives', kind: 'date', optional: true },
  ],
});
