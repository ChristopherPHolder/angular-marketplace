import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { BankTransaction } from '@marketplace/entities/bank-transaction/model';

import { BankTransactionDetailPanel } from '../bank-transaction-detail-panel/bank-transaction-detail-panel';
import { BankTransactionPrintSheet } from '../bank-transaction-print-sheet/bank-transaction-print-sheet';
import { BankTransactionQuickEdit } from '../bank-transaction-quick-edit/bank-transaction-quick-edit';
import { BankTransactionActivity } from '../bank-transaction-activity/bank-transaction-activity';
import { BankTransactionFlow } from '../bank-transaction-flow/bank-transaction-flow';

/** More ways to look at one bank movement. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-bank-transaction-inspector',
  imports: [
    BankTransactionActivity,
    BankTransactionDetailPanel,
    BankTransactionFlow,
    BankTransactionPrintSheet,
    BankTransactionQuickEdit,
    TextPipe,
  ],
  templateUrl: './bank-transaction-inspector.html',
  styleUrl: './bank-transaction-inspector.scss',
})
export class BankTransactionInspector {
  readonly bankTransaction = input.required<BankTransaction>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<BankTransaction>>();

  protected readonly way = signal('');
}
