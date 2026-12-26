import { Component, computed, input } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { choiceIn } from '@marketplace/core/kinds/util';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { HallPicture } from '@marketplace/design-system/hall-plan';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  Venue,
  VENUE_KIND,
  VENUE_KIND_OPTIONS,
} from '@marketplace/entities/venue/model';
import { numbersOf } from '@marketplace/venues/halls/util';

/** A hall the way it looks from above, how many fit, and what is on next. */
@Component({
  selector: 'venues-hall-entry',
  imports: [
    Card,
    CardLink,
    DatePipe,
    HallPicture,
    KindLabel,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './hall-entry.html',
  styleUrl: './hall-entry.scss',
})
export class HallEntry {
  protected readonly venueKind = VENUE_KIND;
  readonly venue = input.required<Venue>();
  /** The next one in it. */
  readonly next = input<VenueEvent>();

  protected readonly kind = computed(
    () => choiceIn(VENUE_KIND_OPTIONS, this.venue().kind).label,
  );
  protected readonly numbers = computed(() => numbersOf(this.venue().plan));
  /** Seen from above, only the lowest floor is there. */
  protected readonly floor = computed(() => this.venue().plan.floors?.[0]);
}
