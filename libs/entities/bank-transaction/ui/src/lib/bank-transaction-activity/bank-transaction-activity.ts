import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { BankTransaction } from '@marketplace/entities/bank-transaction/model';

import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** What happened to one bank movement and what is still ahead, from its dates. */
@Component({
  selector: 'entity-bank-transaction-activity',
  imports: [BankTransactionTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './bank-transaction-activity.html',
  styleUrl: './bank-transaction-activity.scss',
})
export class BankTransactionActivity {
  readonly bankTransaction = input.required<BankTransaction>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Booked', at: this.bankTransaction().bookedAt }]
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
