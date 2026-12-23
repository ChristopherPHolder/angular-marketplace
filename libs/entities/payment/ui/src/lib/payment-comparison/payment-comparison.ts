import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  Payment,
} from '@marketplace/entities/payment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PaymentTitlePipe } from '../payment-title-pipe';

/** Up to four payments next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-payment-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PaymentTitlePipe,
    TextPipe,
  ],
  templateUrl: './payment-comparison.html',
  styleUrl: './payment-comparison.scss',
})
export class PaymentComparison {
  readonly payments = input.required<readonly Payment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.payments()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.payments().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
    refunded: [...this.compared()].sort(
      (a, b) => (b.refunded?.amount ?? 0) - (a.refunded?.amount ?? 0),
    )[0]?.id,
    risk: [...this.compared()].sort((a, b) => (b.risk ?? 0) - (a.risk ?? 0))[0]
      ?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Payment): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PAYMENT_PURPOSE_OPTIONS = PAYMENT_PURPOSE_OPTIONS;
  protected readonly PAYMENT_METHOD_OPTIONS = PAYMENT_METHOD_OPTIONS;
}
