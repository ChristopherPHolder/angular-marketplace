import { Component, computed, input } from '@angular/core';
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

import { PaymentTitlePipe } from '../payment-title-pipe';

/** All payments as one table for paper, with sums below. */
@Component({
  selector: 'entity-payment-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, PaymentTitlePipe, TextPipe],
  templateUrl: './payment-list-sheet.html',
  styleUrl: './payment-list-sheet.scss',
})
export class PaymentListSheet {
  readonly payments = input.required<readonly Payment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.payments();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      refunded: all.reduce(
        (total, one) => total + (one.refunded?.amount ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () => this.payments().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PAYMENT_PURPOSE_OPTIONS = PAYMENT_PURPOSE_OPTIONS;
  protected readonly PAYMENT_METHOD_OPTIONS = PAYMENT_METHOD_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
