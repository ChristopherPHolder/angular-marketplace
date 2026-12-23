import { Component, input } from '@angular/core';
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

import { VenueEventLabel } from '../venue-event-label/venue-event-label';
import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** One event on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-venue-event-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    VenueEventLabel,
    VenueEventTitlePipe,
  ],
  templateUrl: './venue-event-print-sheet.html',
  styleUrl: './venue-event-print-sheet.scss',
})
export class VenueEventPrintSheet {
  readonly venueEvent = input.required<VenueEvent>();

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
