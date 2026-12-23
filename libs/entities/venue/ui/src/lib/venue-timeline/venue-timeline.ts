import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { VENUE_KIND_OPTIONS, Venue } from '@marketplace/entities/venue/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueTitlePipe } from '../venue-title-pipe';

/** Halls in the order of updated, month by month. */
@Component({
  selector: 'entity-venue-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-timeline.html',
  styleUrl: './venue-timeline.scss',
})
export class VenueTimeline {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.venues()
      .filter((one) => one.updatedAt)
      .sort((a, b) => (a.updatedAt ?? '').localeCompare(b.updatedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Venue[]>();
    for (const one of dated) {
      const month = (one.updatedAt ?? '').slice(0, 7);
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
  protected readonly VENUE_KIND_OPTIONS = VENUE_KIND_OPTIONS;
}
