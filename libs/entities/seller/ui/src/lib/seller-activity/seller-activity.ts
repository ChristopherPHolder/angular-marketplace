import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Seller } from '@marketplace/entities/seller/model';

import { SellerTitlePipe } from '../seller-title-pipe';

/** What happened to one seller and what is still ahead, from its dates. */
@Component({
  selector: 'entity-seller-activity',
  imports: [DatePipe, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-activity.html',
  styleUrl: './seller-activity.scss',
})
export class SellerActivity {
  readonly seller = input.required<Seller>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Here since', at: this.seller().joinedAt }]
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
