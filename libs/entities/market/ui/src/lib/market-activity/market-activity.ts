import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

import { MarketTitlePipe } from '../market-title-pipe';

/** What happened to one market and what is still ahead, from its dates. */
@Component({
  selector: 'entity-market-activity',
  imports: [DatePipe, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-activity.html',
  styleUrl: './market-activity.scss',
})
export class MarketActivity {
  readonly market = input.required<Market>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Last published', at: this.market().publishedAt }]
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
