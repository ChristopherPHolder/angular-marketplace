import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { VenueEvent } from '@marketplace/entities/venue-event/model';

/** The numbers of all events together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-venue-event-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './venue-event-figures.html',
  styleUrl: './venue-event-figures.scss',
})
export class VenueEventFigures {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly fromAge = computed(() =>
    this.figure(
      this.venueEvents().map((one) => one.fromAge),
      undefined,
    ),
  );
  protected readonly ticketsEach = computed(() =>
    this.figure(
      this.venueEvents().map((one) => one.ticketsEach),
      undefined,
    ),
  );
  protected readonly resaleLimit = computed(() =>
    this.figure(
      this.venueEvents().map((one) => one.resaleLimit),
      undefined,
    ),
  );
  protected readonly capacity = computed(() =>
    this.figure(
      this.venueEvents().map((one) => one.capacity),
      undefined,
    ),
  );
  protected readonly sold = computed(() =>
    this.figure(
      this.venueEvents().map((one) => one.sold),
      undefined,
    ),
  );
  protected readonly inside = computed(() =>
    this.figure(
      this.venueEvents().map((one) => one.inside),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
