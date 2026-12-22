import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  LISTING_STATUSES,
  Listing,
  listingOption,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { ListingHighlight } from '../listing-highlight/listing-highlight';

/** The top of a page about one listing. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-listing-header',
  imports: [
    Badge,
    DatePipe,
    Image,
    ListingHighlight,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './listing-header.html',
  styleUrl: './listing-header.scss',
})
export class ListingHeader {
  readonly listing = input.required<Listing>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly status = computed(() =>
    listingOption(LISTING_STATUSES, this.listing().status),
  );
}
