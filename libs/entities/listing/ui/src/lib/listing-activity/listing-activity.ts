import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Listing } from '@marketplace/entities/listing/model';

import { ListingTitlePipe } from '../listing-title-pipe';

/** What happened to one listing and what is still ahead, from its dates. */
@Component({
  selector: 'entity-listing-activity',
  imports: [DatePipe, ListingTitlePipe, NumberPipe, TextPipe],
  templateUrl: './listing-activity.html',
  styleUrl: './listing-activity.scss',
})
export class ListingActivity {
  readonly listing = input.required<Listing>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Ends', at: this.listing().endsAt },
      { label: 'Published', at: this.listing().publishedAt },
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
