import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  VenueEvent,
  cheapestPrice,
  placesLeft,
} from '@marketplace/entities/venue-event/model';

/** What people look for in an event. Every larger view has it in it. */
@Component({
  selector: 'entity-venue-event-highlight',
  imports: [DatePipe, Icon, MoneyPipe, TextPipe],
  templateUrl: './venue-event-highlight.html',
  styleUrl: './venue-event-highlight.scss',
})
export class VenueEventHighlight {
  readonly venueEvent = input.required<VenueEvent>();

  protected readonly from = computed(() => cheapestPrice(this.venueEvent()));
  protected readonly left = computed(() => placesLeft(this.venueEvent()));
}
