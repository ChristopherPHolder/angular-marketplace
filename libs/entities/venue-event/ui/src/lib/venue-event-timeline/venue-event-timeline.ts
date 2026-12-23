import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VENUE_EVENT_KIND_OPTIONS,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** Events in the order of doors open, month by month. */
@Component({
  selector: 'entity-venue-event-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    VenueEventTitlePipe,
  ],
  templateUrl: './venue-event-timeline.html',
  styleUrl: './venue-event-timeline.scss',
})
export class VenueEventTimeline {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.venueEvents()
      .filter((one) => one.doorsAt)
      .sort((a, b) => (a.doorsAt ?? '').localeCompare(b.doorsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, VenueEvent[]>();
    for (const one of dated) {
      const month = (one.doorsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VENUE_EVENT_KIND_OPTIONS = VENUE_EVENT_KIND_OPTIONS;
}
