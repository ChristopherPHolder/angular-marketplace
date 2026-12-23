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
  LEDGER_ACCOUNT_STATUSES,
  LedgerAccount,
  nextLedgerAccountStatuses,
} from '@marketplace/entities/ledger-account/model';

import { LedgerAccountLabel } from '../ledger-account-label/ledger-account-label';
import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** Tick several accounts in the books to take them out as a table or move them on together. */
@Component({
  selector: 'entity-ledger-account-bulk',
  imports: [LedgerAccountLabel, LedgerAccountTitlePipe, NumberPipe, TextPipe],
  templateUrl: './ledger-account-bulk.html',
  styleUrl: './ledger-account-bulk.scss',
})
export class LedgerAccountBulk {
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: LedgerAccount['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.ledgerAccounts().filter(({ id }) =>
      this.chosen().has(id),
    );
    return LEDGER_ACCOUNT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextLedgerAccountStatuses(one).includes(value)),
    );
  });

  protected move(status: LedgerAccount['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.ledgerAccounts().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'balance',
      'entries',
      'code',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.ledgerAccounts()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
