import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  INVOICE_KIND_OPTIONS,
  Invoice,
} from '@marketplace/entities/invoice/model';

/** The few things about one invoice that change often, without its whole form. */
@Component({
  selector: 'entity-invoice-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './invoice-quick-edit.html',
  styleUrl: './invoice-quick-edit.scss',
})
export class InvoiceQuickEdit {
  readonly invoice = input.required<Invoice>();
  /** Only what was changed. */
  readonly saved = output<Partial<Invoice>>();

  private readonly start = computed(() => ({
    issuer: this.invoice().issuer ?? '',
    recipient: this.invoice().recipient ?? '',
    kind: this.invoice().kind ?? '',
    taxRate: this.invoice().taxRate ?? null,
    dueAt: (this.invoice().dueAt ?? '').slice(0, 10),
    paidAt: (this.invoice().paidAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly INVOICE_KIND_OPTIONS = INVOICE_KIND_OPTIONS;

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
      issuer: String(draft['issuer']),
      recipient: String(draft['recipient']),
      kind: draft['kind'] as Invoice['kind'],
      taxRate: Number(draft['taxRate']),
      dueAt: String(draft['dueAt']),
      paidAt: String(draft['paidAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
