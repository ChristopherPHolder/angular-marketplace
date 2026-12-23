import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BankTransaction,
} from '@marketplace/entities/bank-transaction/model';

/** The few things about one bank movement that change often, without its whole form. */
@Component({
  selector: 'entity-bank-transaction-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './bank-transaction-quick-edit.html',
  styleUrl: './bank-transaction-quick-edit.scss',
})
export class BankTransactionQuickEdit {
  readonly bankTransaction = input.required<BankTransaction>();
  /** Only what was changed. */
  readonly saved = output<Partial<BankTransaction>>();

  private readonly start = computed(() => ({
    counterparty: this.bankTransaction().counterparty ?? '',
    purpose: this.bankTransaction().purpose ?? '',
    amount: this.bankTransaction().amount?.amount ?? null,
    method: this.bankTransaction().method ?? '',
    reference: this.bankTransaction().reference ?? '',
    account: this.bankTransaction().account ?? '',
    bookedAt: (this.bankTransaction().bookedAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly BANK_TRANSACTION_METHOD_OPTIONS =
    BANK_TRANSACTION_METHOD_OPTIONS;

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
      counterparty: String(draft['counterparty']),
      purpose: String(draft['purpose']),
      amount: {
        amount: Number(draft['amount']),
        currency: this.bankTransaction().amount?.currency ?? 'EUR',
      },
      method: draft['method'] as BankTransaction['method'],
      reference: String(draft['reference']),
      account: String(draft['account']),
      bookedAt: String(draft['bookedAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
