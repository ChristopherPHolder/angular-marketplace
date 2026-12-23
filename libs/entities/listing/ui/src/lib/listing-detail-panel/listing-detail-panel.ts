import { Component, input, signal } from '@angular/core';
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

import { ListingTitlePipe } from '../listing-title-pipe';

/** Everything about one listing beside a list, in groups that fold. */
@Component({
  selector: 'entity-listing-detail-panel',
  imports: [DatePipe, ListingTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './listing-detail-panel.html',
  styleUrl: './listing-detail-panel.scss',
})
export class ListingDetailPanel {
  readonly listing = input.required<Listing>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LISTING_PER_OPTIONS = LISTING_PER_OPTIONS;
  protected readonly LISTING_SALE_MODE_OPTIONS = LISTING_SALE_MODE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.listing().id);
    this.copied.set(true);
  }
}
