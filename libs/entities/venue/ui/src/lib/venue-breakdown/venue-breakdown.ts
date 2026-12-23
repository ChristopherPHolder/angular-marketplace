import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  VENUE_KIND_OPTIONS,
  VENUE_STATUSES,
  Venue,
} from '@marketplace/entities/venue/model';

/** How many halls there are of each kind and what they add up to. */
@Component({
  selector: 'entity-venue-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './venue-breakdown.html',
  styleUrl: './venue-breakdown.scss',
})
export class VenueBreakdown {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? VENUE_STATUSES : VENUE_KIND_OPTIONS;
    const all = this.venues();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.capacity ?? 0), 0),
      };
    });
  });
}
