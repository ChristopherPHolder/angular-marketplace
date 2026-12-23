import {
  LedgerAccountLoader,
  LedgerAccountRepository,
} from '@marketplace/entities/ledger-account/data-access';
import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LEDGER_ACCOUNT_STATUSES,
  LedgerAccount,
  ledgerAccountTitle,
} from '@marketplace/entities/ledger-account/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load accounts in the books, and what is worth knowing about each. */
export const ledgerAccountData = recordData<LedgerAccount>({
  loader: LedgerAccountLoader,
  repository: LedgerAccountRepository,
  label: 'Account in the books',
  failed: 'We couldn’t load the accounts in the books',
  titleOf: ledgerAccountTitle,
  sort: 'code',
  statuses: LEDGER_ACCOUNT_STATUSES,
  choices: {
    status: LEDGER_ACCOUNT_STATUSES,
    kind: LEDGER_ACCOUNT_KIND_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'balance', label: 'Balance', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});
