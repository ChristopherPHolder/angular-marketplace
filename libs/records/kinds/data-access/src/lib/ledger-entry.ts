import {
  LedgerEntryLoader,
  LedgerEntryRepository,
} from '@marketplace/entities/ledger-entry/data-access';
import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LEDGER_ENTRY_STATUSES,
  LedgerEntry,
  ledgerEntryTitle,
} from '@marketplace/entities/ledger-entry/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load entries, and what is worth knowing about each. */
export const ledgerEntryData = recordData<LedgerEntry>({
  loader: LedgerEntryLoader,
  repository: LedgerEntryRepository,
  label: 'Entry',
  failed: 'We couldn’t load the entries',
  titleOf: ledgerEntryTitle,
  sort: '-bookedOn',
  statuses: LEDGER_ENTRY_STATUSES,
  choices: { status: LEDGER_ENTRY_STATUSES, side: LEDGER_ENTRY_SIDE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Amount', kind: 'money' },
    { name: 'side', label: 'Side', kind: 'choice' },
  ],
});
