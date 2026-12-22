import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Rating } from '@marketplace/design-system/rating';
import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
  LISTING_STATUSES,
  Listing,
  listingOption,
} from '@marketplace/entities/listing/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-listing-summary',
  imports: [
    Badge,
    DatePipe,
    Icon,
    Image,
    MoneyPipe,
    NumberPipe,
    Rating,
    TextPipe,
  ],
  templateUrl: './listing-summary.html',
  styleUrl: './listing-summary.scss',
})
export class ListingSummary {
  readonly listing = input.required<Listing>();

  protected readonly status = computed(() =>
    listingOption(LISTING_STATUSES, this.listing().status),
  );
  protected readonly perOption = computed(() =>
    listingOption(LISTING_PER_OPTIONS, this.listing().per),
  );
  protected readonly saleModeOption = computed(() =>
    listingOption(LISTING_SALE_MODE_OPTIONS, this.listing().saleMode),
  );
}
