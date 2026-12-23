import { Component, input, signal } from '@angular/core';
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

/** Everything about one event beside a list, in groups that fold. */
@Component({
  selector: 'entity-venue-event-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, TextPipe, VenueEventTitlePipe],
  templateUrl: './venue-event-detail-panel.html',
  styleUrl: './venue-event-detail-panel.scss',
})
export class VenueEventDetailPanel {
  readonly venueEvent = input.required<VenueEvent>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VENUE_EVENT_KIND_OPTIONS = VENUE_EVENT_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.venueEvent().id);
    this.copied.set(true);
  }
}
