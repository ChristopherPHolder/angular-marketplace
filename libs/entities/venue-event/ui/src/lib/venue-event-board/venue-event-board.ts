import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VENUE_EVENT_KIND_OPTIONS,
  VENUE_EVENT_STATUSES,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** Events in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-venue-event-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    VenueEventTitlePipe,
  ],
  templateUrl: './venue-event-board.html',
  styleUrl: './venue-event-board.scss',
})
export class VenueEventBoard {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    VENUE_EVENT_STATUSES.map((status) => {
      const all = this.venueEvents().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.revenue?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.venueEvents().find((one) => one.revenue)?.revenue?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VENUE_EVENT_KIND_OPTIONS = VENUE_EVENT_KIND_OPTIONS;
}
