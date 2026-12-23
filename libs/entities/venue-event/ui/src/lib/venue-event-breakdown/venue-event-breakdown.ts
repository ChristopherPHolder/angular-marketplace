import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VENUE_EVENT_KIND_OPTIONS,
  VENUE_EVENT_STATUSES,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';

/** How many events there are of each kind and what they add up to. */
@Component({
  selector: 'entity-venue-event-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './venue-event-breakdown.html',
  styleUrl: './venue-event-breakdown.scss',
})
export class VenueEventBreakdown {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? VENUE_EVENT_STATUSES : VENUE_EVENT_KIND_OPTIONS;
    const all = this.venueEvents();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.revenue?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.venueEvents().find((one) => one.revenue)?.revenue?.currency ?? 'EUR',
  );
}
