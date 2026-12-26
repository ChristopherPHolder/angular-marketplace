import { describeKind } from '@marketplace/core/kinds/util';

import type { BankTransaction } from './bank-transaction';
import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BANK_TRANSACTION_STATUSES,
} from './bank-transaction-options';

/** Everything the shared views, pages, stores and sources know about bank movements. */
export const BANK_TRANSACTION_KIND = describeKind<BankTransaction>({
  name: 'bank-transaction',
  plural: 'bank-transactions',
  label: 'Bank movement',
  labelMany: 'Bank movements',
  icon: 'credit-card',
  title: 'counterparty',
  sort: '-bookedAt',
  search: ['counterparty', 'purpose', 'reference'],
  statuses: BANK_TRANSACTION_STATUSES,
  look: {
    subtitle: 'purpose',
    amount: 'amount',
    facts: ['bookedAt', 'method', 'account'],
    moment: 'bookedAt',
  },
  fields: [
    { name: 'counterparty', label: 'Who', kind: 'text' },
    { name: 'purpose', label: 'What for', kind: 'text' },
    { name: 'amount', label: 'Amount', kind: 'money' },
    {
      name: 'method',
      label: 'How',
      kind: 'choice',
      options: BANK_TRANSACTION_METHOD_OPTIONS,
    },
    { name: 'reference', label: 'Reference', kind: 'text', optional: true },
    { name: 'account', label: 'Our account', kind: 'text' },
    { name: 'bookedAt', label: 'Booked', kind: 'date' },
  ],
});
