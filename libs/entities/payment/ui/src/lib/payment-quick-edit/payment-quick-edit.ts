import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  Payment,
} from '@marketplace/entities/payment/model';

/** The few things about one payment that change often, without its whole form. */
@Component({
  selector: 'entity-payment-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './payment-quick-edit.html',
  styleUrl: './payment-quick-edit.scss',
})
export class PaymentQuickEdit {
  readonly payment = input.required<Payment>();
  /** Only what was changed. */
  readonly saved = output<Partial<Payment>>();

  private readonly start = computed(() => ({
    purpose: this.payment().purpose ?? '',
    amount: this.payment().amount?.amount ?? null,
    method: this.payment().method ?? '',
    methodText: this.payment().methodText ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly PAYMENT_PURPOSE_OPTIONS = PAYMENT_PURPOSE_OPTIONS;
  protected readonly PAYMENT_METHOD_OPTIONS = PAYMENT_METHOD_OPTIONS;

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
      purpose: draft['purpose'] as Payment['purpose'],
      amount: {
        amount: Number(draft['amount']),
        currency: this.payment().amount?.currency ?? 'EUR',
      },
      method: draft['method'] as Payment['method'],
      methodText: String(draft['methodText']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
