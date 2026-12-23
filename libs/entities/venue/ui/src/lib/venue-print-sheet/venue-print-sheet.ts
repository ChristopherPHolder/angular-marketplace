import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { VENUE_KIND_OPTIONS, Venue } from '@marketplace/entities/venue/model';

import { VenueLabel } from '../venue-label/venue-label';
import { VenueTitlePipe } from '../venue-title-pipe';

/** One hall on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-venue-print-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, VenueLabel, VenueTitlePipe],
  templateUrl: './venue-print-sheet.html',
  styleUrl: './venue-print-sheet.scss',
})
export class VenuePrintSheet {
  readonly venue = input.required<Venue>();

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
