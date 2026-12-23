import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Venue } from '@marketplace/entities/venue/model';

import { VenueTitlePipe } from '../venue-title-pipe';

/** What happened to one hall and what is still ahead, from its dates. */
@Component({
  selector: 'entity-venue-activity',
  imports: [DatePipe, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-activity.html',
  styleUrl: './venue-activity.scss',
})
export class VenueActivity {
  readonly venue = input.required<Venue>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Updated', at: this.venue().updatedAt }]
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
