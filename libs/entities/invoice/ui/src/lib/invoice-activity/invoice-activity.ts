import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Invoice } from '@marketplace/entities/invoice/model';

import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** What happened to one invoice and what is still ahead, from its dates. */
@Component({
  selector: 'entity-invoice-activity',
  imports: [DatePipe, InvoiceTitlePipe, NumberPipe, TextPipe],
  templateUrl: './invoice-activity.html',
  styleUrl: './invoice-activity.scss',
})
export class InvoiceActivity {
  readonly invoice = input.required<Invoice>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Issued', at: this.invoice().issuedAt },
      { label: 'Due', at: this.invoice().dueAt },
      { label: 'Paid on', at: this.invoice().paidAt },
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
