import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { VenueEvent } from '@marketplace/entities/venue-event/model';

import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** What happened to one event and what is still ahead, from its dates. */
@Component({
  selector: 'entity-venue-event-activity',
  imports: [DatePipe, NumberPipe, TextPipe, VenueEventTitlePipe],
  templateUrl: './venue-event-activity.html',
  styleUrl: './venue-event-activity.scss',
})
export class VenueEventActivity {
  readonly venueEvent = input.required<VenueEvent>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Doors open', at: this.venueEvent().doorsAt },
      { label: 'Starts', at: this.venueEvent().startsAt },
      { label: 'Ends', at: this.venueEvent().endsAt },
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
