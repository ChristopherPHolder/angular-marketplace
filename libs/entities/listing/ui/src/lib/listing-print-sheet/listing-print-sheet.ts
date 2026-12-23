import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
  Listing,
} from '@marketplace/entities/listing/model';

import { ListingLabel } from '../listing-label/listing-label';
import { ListingTitlePipe } from '../listing-title-pipe';

/** One listing on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-listing-print-sheet',
  imports: [
    DatePipe,
    ListingLabel,
    ListingTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './listing-print-sheet.html',
  styleUrl: './listing-print-sheet.scss',
})
export class ListingPrintSheet {
  readonly listing = input.required<Listing>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LISTING_PER_OPTIONS = LISTING_PER_OPTIONS;
  protected readonly LISTING_SALE_MODE_OPTIONS = LISTING_SALE_MODE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
