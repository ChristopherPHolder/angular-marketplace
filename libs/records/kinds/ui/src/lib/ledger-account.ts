import {
  LedgerAccountCard,
  LedgerAccountHighlight,
  LedgerAccountInspector,
  LedgerAccountLabel,
  LedgerAccountRow,
  LedgerAccountWays,
} from '@marketplace/entities/ledger-account/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws accounts in the books. */
export const ledgerAccountViews: RecordViews = {
  input: 'ledgerAccount',
  inputs: 'ledgerAccounts',
  ways: LedgerAccountWays,
  row: LedgerAccountRow,
  card: LedgerAccountCard,
  label: LedgerAccountLabel,
  inspector: LedgerAccountInspector,
  looks: [LedgerAccountLabel, LedgerAccountHighlight, LedgerAccountCard],
};
