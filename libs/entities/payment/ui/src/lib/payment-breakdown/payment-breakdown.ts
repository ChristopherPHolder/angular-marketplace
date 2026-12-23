import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  PAYMENT_STATUSES,
  Payment,
} from '@marketplace/entities/payment/model';

/** How many payments there are of each kind and what they add up to. */
@Component({
  selector: 'entity-payment-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './payment-breakdown.html',
  styleUrl: './payment-breakdown.scss',
})
export class PaymentBreakdown {
  readonly payments = input.required<readonly Payment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'purpose' | 'method'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? PAYMENT_STATUSES
        : by === 'purpose'
          ? PAYMENT_PURPOSE_OPTIONS
          : PAYMENT_METHOD_OPTIONS;
    const all = this.payments();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.payments().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
