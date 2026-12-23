import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bidder } from '@marketplace/entities/bidder/model';

import { BidderTitlePipe } from '../bidder-title-pipe';

/** What happened to one bidder and what is still ahead, from its dates. */
@Component({
  selector: 'entity-bidder-activity',
  imports: [BidderTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './bidder-activity.html',
  styleUrl: './bidder-activity.scss',
})
export class BidderActivity {
  readonly bidder = input.required<Bidder>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Registered', at: this.bidder().registeredAt }]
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
