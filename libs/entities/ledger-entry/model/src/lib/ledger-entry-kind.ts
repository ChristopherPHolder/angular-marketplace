import { describeKind } from '@marketplace/core/kinds/util';

import type { LedgerEntry } from './ledger-entry';
import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LEDGER_ENTRY_STATUSES,
} from './ledger-entry-options';

/** Everything the shared views, pages, stores and sources know about entries. */
export const LEDGER_ENTRY_KIND = describeKind<LedgerEntry>({
  name: 'ledger-entry',
  plural: 'ledger-entries',
  label: 'Entry',
  labelMany: 'Entries',
  icon: 'receipt',
  title: 'text',
  sort: '-bookedOn',
  search: ['text', 'receipt', 'accountName'],
  statuses: LEDGER_ENTRY_STATUSES,
  look: {
    subtitle: 'accountName',
    amount: 'amount',
    facts: ['bookedOn', 'side', 'receipt'],
    moment: 'bookedOn',
    highlighted: ['amount'],
    usual: 'posted',
  },
  fields: [
    { name: 'text', label: 'What it is', kind: 'text' },
    {
      name: 'accountId',
      label: 'Account',
      kind: 'reference',
      to: 'ledger-account',
      nameField: 'accountName',
    },
    { name: 'amount', label: 'Amount', kind: 'money' },
    {
      name: 'side',
      label: 'Side',
      kind: 'choice',
      options: LEDGER_ENTRY_SIDE_OPTIONS,
    },
    { name: 'taxRate', label: 'Tax', kind: 'percentage', optional: true },
    { name: 'receipt', label: 'Receipt', kind: 'text', optional: true },
    { name: 'bookedOn', label: 'Booked on', kind: 'date' },
  ],
});
