import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LedgerAccount } from '@marketplace/entities/ledger-account/model';

import { LedgerAccountDetailPanel } from '../ledger-account-detail-panel/ledger-account-detail-panel';
import { LedgerAccountPrintSheet } from '../ledger-account-print-sheet/ledger-account-print-sheet';
import { LedgerAccountQuickEdit } from '../ledger-account-quick-edit/ledger-account-quick-edit';
import { LedgerAccountFlow } from '../ledger-account-flow/ledger-account-flow';

/** More ways to look at one account in the books. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-ledger-account-inspector',
  imports: [
    LedgerAccountDetailPanel,
    LedgerAccountFlow,
    LedgerAccountPrintSheet,
    LedgerAccountQuickEdit,
    TextPipe,
  ],
  templateUrl: './ledger-account-inspector.html',
  styleUrl: './ledger-account-inspector.scss',
})
export class LedgerAccountInspector {
  readonly ledgerAccount = input.required<LedgerAccount>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<LedgerAccount>>();

  protected readonly way = signal('');
}
