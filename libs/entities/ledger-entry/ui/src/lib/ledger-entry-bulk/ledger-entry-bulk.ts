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
  LEDGER_ENTRY_STATUSES,
  LedgerEntry,
  nextLedgerEntryStatuses,
} from '@marketplace/entities/ledger-entry/model';

import { LedgerEntryLabel } from '../ledger-entry-label/ledger-entry-label';
import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** Tick several entries to take them out as a table or move them on together. */
@Component({
  selector: 'entity-ledger-entry-bulk',
  imports: [LedgerEntryLabel, LedgerEntryTitlePipe, NumberPipe, TextPipe],
  templateUrl: './ledger-entry-bulk.html',
  styleUrl: './ledger-entry-bulk.scss',
})
export class LedgerEntryBulk {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: LedgerEntry['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.ledgerEntries().filter(({ id }) =>
      this.chosen().has(id),
    );
    return LEDGER_ENTRY_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextLedgerEntryStatuses(one).includes(value)),
    );
  });

  protected move(status: LedgerEntry['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.ledgerEntries().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'side',
      'amount',
      'bookedOn',
      'taxRate',
      'text',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.ledgerEntries()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
