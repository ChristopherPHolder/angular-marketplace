import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VENUE_KIND_OPTIONS,
  VENUE_STATUSES,
  Venue,
} from '@marketplace/entities/venue/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueTitlePipe } from '../venue-title-pipe';

/** Halls in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-venue-board',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-board.html',
  styleUrl: './venue-board.scss',
})
export class VenueBoard {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    VENUE_STATUSES.map((status) => {
      const all = this.venues().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.capacity ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VENUE_KIND_OPTIONS = VENUE_KIND_OPTIONS;
}
