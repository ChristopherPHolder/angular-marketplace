import { Component, computed, input } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PaymentTitlePipe } from '../payment-title-pipe';

/** Payments in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-payment-board',
  imports: [MarketLink, MoneyPipe, NumberPipe, PaymentTitlePipe, TextPipe],
  templateUrl: './payment-board.html',
  styleUrl: './payment-board.scss',
})
export class PaymentBoard {
  readonly payments = input.required<readonly Payment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PAYMENT_STATUSES.map((status) => {
      const all = this.payments().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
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
}
