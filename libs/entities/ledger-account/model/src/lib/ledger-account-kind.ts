import { describeKind } from '@marketplace/core/kinds/util';

import type { LedgerAccount } from './ledger-account';
import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LEDGER_ACCOUNT_STATUSES,
} from './ledger-account-options';

/** Everything the shared views, pages, stores and sources know about accounts in the books. */
export const LEDGER_ACCOUNT_KIND = describeKind<LedgerAccount>({
  name: 'ledger-account',
  plural: 'ledger-accounts',
  label: 'Account in the books',
  labelMany: 'Accounts in the books',
  icon: 'chart',
  title: 'name',
  sort: 'code',
  search: ['code', 'name', 'note'],
  statuses: LEDGER_ACCOUNT_STATUSES,
  look: {
    subtitle: 'code',
    amount: 'balance',
    facts: ['kind', 'entries'],
    text: 'note',
    highlighted: ['entries'],
    usual: 'open',
  },
  fields: [
    { name: 'code', label: 'Number', kind: 'text' },
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: LEDGER_ACCOUNT_KIND_OPTIONS,
    },
    { name: 'balance', label: 'Balance', kind: 'money', system: true },
    { name: 'entries', label: 'Entries', kind: 'number', system: true },
    { name: 'note', label: 'What goes in here', kind: 'text', optional: true },
  ],
});
