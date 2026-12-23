import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { BankTransaction } from '@marketplace/entities/bank-transaction/model';

import { BankTransactionBoard } from '../bank-transaction-board/bank-transaction-board';
import { BankTransactionMonth } from '../bank-transaction-month/bank-transaction-month';
import { BankTransactionTimeline } from '../bank-transaction-timeline/bank-transaction-timeline';
import { BankTransactionComparison } from '../bank-transaction-comparison/bank-transaction-comparison';
import { BankTransactionBreakdown } from '../bank-transaction-breakdown/bank-transaction-breakdown';
import { BankTransactionListSheet } from '../bank-transaction-list-sheet/bank-transaction-list-sheet';
import { BankTransactionBulk } from '../bank-transaction-bulk/bank-transaction-bulk';

/** The bank movements of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-bank-transaction-ways',
  imports: [
    BankTransactionBoard,
    BankTransactionBreakdown,
    BankTransactionBulk,
    BankTransactionComparison,
    BankTransactionListSheet,
    BankTransactionMonth,
    BankTransactionTimeline,
    TextPipe,
  ],
  templateUrl: './bank-transaction-ways.html',
  styleUrl: './bank-transaction-ways.scss',
})
export class BankTransactionWays {
  readonly bankTransactions = input.required<readonly BankTransaction[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: BankTransaction['status'];
  }>();

  protected readonly way = signal('list');
}
