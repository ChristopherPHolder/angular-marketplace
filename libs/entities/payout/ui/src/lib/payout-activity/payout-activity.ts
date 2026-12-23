import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Payout } from '@marketplace/entities/payout/model';

import { PayoutTitlePipe } from '../payout-title-pipe';

/** What happened to one payout and what is still ahead, from its dates. */
@Component({
  selector: 'entity-payout-activity',
  imports: [DatePipe, NumberPipe, PayoutTitlePipe, TextPipe],
  templateUrl: './payout-activity.html',
  styleUrl: './payout-activity.scss',
})
export class PayoutActivity {
  readonly payout = input.required<Payout>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Sales from', at: this.payout().from },
      { label: 'Sales until', at: this.payout().to },
      { label: 'Created', at: this.payout().createdAt },
      { label: 'Arrives', at: this.payout().arrivesAt },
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
