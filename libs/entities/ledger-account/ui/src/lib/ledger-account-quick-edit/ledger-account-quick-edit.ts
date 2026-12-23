import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';

/** The few things about one account in the books that change often, without its whole form. */
@Component({
  selector: 'entity-ledger-account-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './ledger-account-quick-edit.html',
  styleUrl: './ledger-account-quick-edit.scss',
})
export class LedgerAccountQuickEdit {
  readonly ledgerAccount = input.required<LedgerAccount>();
  /** Only what was changed. */
  readonly saved = output<Partial<LedgerAccount>>();

  private readonly start = computed(() => ({
    code: this.ledgerAccount().code ?? '',
    name: this.ledgerAccount().name ?? '',
    kind: this.ledgerAccount().kind ?? '',
    note: this.ledgerAccount().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly LEDGER_ACCOUNT_KIND_OPTIONS = LEDGER_ACCOUNT_KIND_OPTIONS;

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
      code: String(draft['code']),
      name: String(draft['name']),
      kind: draft['kind'] as LedgerAccount['kind'],
      note: String(draft['note']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
