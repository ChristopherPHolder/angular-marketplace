import { Component, computed, input } from '@angular/core';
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

import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** All events as one table for paper, with sums below. */
@Component({
  selector: 'entity-venue-event-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, TextPipe, VenueEventTitlePipe],
  templateUrl: './venue-event-list-sheet.html',
  styleUrl: './venue-event-list-sheet.scss',
})
export class VenueEventListSheet {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.venueEvents();
    return {
      revenue: all.reduce(
        (total, one) => total + (one.revenue?.amount ?? 0),
        0,
      ),
      fromAge: all.reduce((total, one) => total + (one.fromAge ?? 0), 0),
      ticketsEach: all.reduce(
        (total, one) => total + (one.ticketsEach ?? 0),
        0,
      ),
    };
  });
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

  protected print(): void {
    globalThis.print?.();
  }
}
