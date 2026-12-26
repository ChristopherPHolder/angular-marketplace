import { KindViews } from '@marketplace/core/kinds/util';
import {
  LedgerAccount,
  LEDGER_ACCOUNT_KIND,
} from '@marketplace/entities/ledger-account/model';
import { LedgerAccountHighlight } from './ledger-account-highlight/ledger-account-highlight';

/** What only accounts in the books have, for the views and pages that all kinds share. */
export const LEDGER_ACCOUNT_VIEWS: KindViews<LedgerAccount> = {
  kind: LEDGER_ACCOUNT_KIND,
  highlight: LedgerAccountHighlight,
};
