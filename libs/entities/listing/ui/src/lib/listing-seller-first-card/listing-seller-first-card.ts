import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Rating } from '@marketplace/design-system/rating';
import {
  Listing,
  listingPrice,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { ListingPicture } from '../listing-picture/listing-picture';

/** Who sells it comes before what it is, for markets people come to for the sellers. */
@Component({
  selector: 'entity-listing-seller-first-card',
  imports: [
    Avatar,
    CardLink,
    DatePipe,
    ListingPicture,
    MarketLink,
    NumberPipe,
    Opening,
    PriceLabel,
    Rating,
    TextPipe,
  ],
  templateUrl: './listing-seller-first-card.html',
  styleUrl: './listing-seller-first-card.scss',
})
export class ListingSellerFirstCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly price = computed(() => listingPrice(this.listing()));
}
