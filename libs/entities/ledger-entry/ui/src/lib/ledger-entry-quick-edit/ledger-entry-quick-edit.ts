import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LedgerEntry,
} from '@marketplace/entities/ledger-entry/model';

/** The few things about one entry that change often, without its whole form. */
@Component({
  selector: 'entity-ledger-entry-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './ledger-entry-quick-edit.html',
  styleUrl: './ledger-entry-quick-edit.scss',
})
export class LedgerEntryQuickEdit {
  readonly ledgerEntry = input.required<LedgerEntry>();
  /** Only what was changed. */
  readonly saved = output<Partial<LedgerEntry>>();

  private readonly start = computed(() => ({
    text: this.ledgerEntry().text ?? '',
    amount: this.ledgerEntry().amount?.amount ?? null,
    side: this.ledgerEntry().side ?? '',
    taxRate: this.ledgerEntry().taxRate ?? null,
    receipt: this.ledgerEntry().receipt ?? '',
    bookedOn: (this.ledgerEntry().bookedOn ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly LEDGER_ENTRY_SIDE_OPTIONS = LEDGER_ENTRY_SIDE_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      text: String(draft['text']),
      amount: {
        amount: Number(draft['amount']),
        currency: this.ledgerEntry().amount?.currency ?? 'EUR',
      },
      side: draft['side'] as LedgerEntry['side'],
      taxRate: Number(draft['taxRate']),
      receipt: String(draft['receipt']),
      bookedOn: String(draft['bookedOn']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
