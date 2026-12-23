import { Component, input } from '@angular/core';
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

import { PaymentLabel } from '../payment-label/payment-label';
import { PaymentTitlePipe } from '../payment-title-pipe';

/** One payment on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-payment-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    PaymentLabel,
    PaymentTitlePipe,
    TextPipe,
  ],
  templateUrl: './payment-print-sheet.html',
  styleUrl: './payment-print-sheet.scss',
})
export class PaymentPrintSheet {
  readonly payment = input.required<Payment>();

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
