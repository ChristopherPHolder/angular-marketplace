import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Payment } from '@marketplace/entities/payment/model';

import { PaymentTitlePipe } from '../payment-title-pipe';

/** What happened to one payment and what is still ahead, from its dates. */
@Component({
  selector: 'entity-payment-activity',
  imports: [DatePipe, NumberPipe, PaymentTitlePipe, TextPipe],
  templateUrl: './payment-activity.html',
  styleUrl: './payment-activity.scss',
})
export class PaymentActivity {
  readonly payment = input.required<Payment>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Started', at: this.payment().createdAt },
      { label: 'Settled', at: this.payment().settledAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
