import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LedgerAccount } from '@marketplace/entities/ledger-account/model';

import { LedgerAccountBoard } from '../ledger-account-board/ledger-account-board';
import { LedgerAccountComparison } from '../ledger-account-comparison/ledger-account-comparison';
import { LedgerAccountBreakdown } from '../ledger-account-breakdown/ledger-account-breakdown';
import { LedgerAccountFigures } from '../ledger-account-figures/ledger-account-figures';
import { LedgerAccountListSheet } from '../ledger-account-list-sheet/ledger-account-list-sheet';
import { LedgerAccountBulk } from '../ledger-account-bulk/ledger-account-bulk';

/** The accounts in the books of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-ledger-account-ways',
  imports: [
    LedgerAccountBoard,
    LedgerAccountBreakdown,
    LedgerAccountBulk,
    LedgerAccountComparison,
    LedgerAccountFigures,
    LedgerAccountListSheet,
    TextPipe,
  ],
  templateUrl: './ledger-account-ways.html',
  styleUrl: './ledger-account-ways.scss',
})
export class LedgerAccountWays {
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: LedgerAccount['status'];
  }>();

  protected readonly way = signal('list');
}
