import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

import { PriceListTitlePipe } from '../price-list-title-pipe';

/** What happened to one price list and what is still ahead, from its dates. */
@Component({
  selector: 'entity-price-list-activity',
  imports: [DatePipe, NumberPipe, PriceListTitlePipe, TextPipe],
  templateUrl: './price-list-activity.html',
  styleUrl: './price-list-activity.scss',
})
export class PriceListActivity {
  readonly priceList = input.required<PriceList>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Valid from', at: this.priceList().validFrom },
      { label: 'Valid until', at: this.priceList().validUntil },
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
