import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** The events by their picture, large enough to recognise. */
@Component({
  selector: 'entity-venue-event-wall',
  imports: [MarketLink, NumberPipe, TextPipe, VenueEventTitlePipe],
  templateUrl: './venue-event-wall.html',
  styleUrl: './venue-event-wall.scss',
})
export class VenueEventWall {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.venueEvents().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.venueEvents().length - this.pictured().length,
  );
}
