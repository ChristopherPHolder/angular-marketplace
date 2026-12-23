import { Component, input, signal } from '@angular/core';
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

/** Everything about one payment beside a list, in groups that fold. */
@Component({
  selector: 'entity-payment-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, PaymentTitlePipe, TextPipe],
  templateUrl: './payment-detail-panel.html',
  styleUrl: './payment-detail-panel.scss',
})
export class PaymentDetailPanel {
  readonly payment = input.required<Payment>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PAYMENT_PURPOSE_OPTIONS = PAYMENT_PURPOSE_OPTIONS;
  protected readonly PAYMENT_METHOD_OPTIONS = PAYMENT_METHOD_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.payment().id);
    this.copied.set(true);
  }
}
