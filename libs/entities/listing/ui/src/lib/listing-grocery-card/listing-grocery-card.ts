import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  LISTING_PER_OPTIONS,
  Listing,
  listingOption,
  listingPrice,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { discountOf } from '@marketplace/entities/price/model';

/** Small, with the whole thing in the picture and what a kilogram costs. */
@Component({
  selector: 'entity-listing-grocery-card',
  imports: [
    Badge,
    CardLink,
    Image,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    Opening,
    TextPipe,
  ],
  templateUrl: './listing-grocery-card.html',
  styleUrl: './listing-grocery-card.scss',
})
export class ListingGroceryCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly per = computed(() =>
    listingOption(LISTING_PER_OPTIONS, this.listing().per),
  );
  protected readonly price = computed(() => listingPrice(this.listing()));
  protected readonly discount = computed(() => discountOf(this.price()));
}
