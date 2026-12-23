import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { VENUE_KIND_OPTIONS, Venue } from '@marketplace/entities/venue/model';

import { VenueTitlePipe } from '../venue-title-pipe';

/** All halls as one table for paper, with sums below. */
@Component({
  selector: 'entity-venue-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-list-sheet.html',
  styleUrl: './venue-list-sheet.scss',
})
export class VenueListSheet {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.venues();
    return {
      capacity: all.reduce((total, one) => total + (one.capacity ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VENUE_KIND_OPTIONS = VENUE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
