import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  LISTING_STATUSES,
  Listing,
  listingOption,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';

import { ListingHighlight } from '../listing-highlight/listing-highlight';

/** Listing for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-listing-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Image,
    ListingHighlight,
    MarketLink,
    Opening,
    TextPipe,
  ],
  templateUrl: './listing-card.html',
  styleUrl: './listing-card.scss',
})
export class ListingCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly status = computed(() =>
    listingOption(LISTING_STATUSES, this.listing().status),
  );
}
