import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_STATUSES,
  BankTransaction,
  nextBankTransactionStatuses,
} from '@marketplace/entities/bank-transaction/model';

import { BankTransactionLabel } from '../bank-transaction-label/bank-transaction-label';
import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** Tick several bank movements to take them out as a table or move them on together. */
@Component({
  selector: 'entity-bank-transaction-bulk',
  imports: [
    BankTransactionLabel,
    BankTransactionTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bank-transaction-bulk.html',
  styleUrl: './bank-transaction-bulk.scss',
})
export class BankTransactionBulk {
  readonly bankTransactions = input.required<readonly BankTransaction[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: BankTransaction['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.bankTransactions().filter(({ id }) =>
      this.chosen().has(id),
    );
    return BANK_TRANSACTION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextBankTransactionStatuses(one).includes(value)),
    );
  });

  protected move(status: BankTransaction['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.bankTransactions().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'method',
      'amount',
      'bookedAt',
      'counterparty',
      'purpose',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.bankTransactions()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
