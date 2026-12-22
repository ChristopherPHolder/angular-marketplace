import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { PriceLabel } from '@marketplace/entities/price/ui';

import { ListingTitlePipe } from '../listing-title-pipe';

/** All pictures side by side: a finger or the keyboard moves through them. */
@Component({
  selector: 'entity-listing-swipeable-card',
  imports: [
    CardLink,
    Image,
    ListingTitlePipe,
    MarketLink,
    Opening,
    PriceLabel,
    TextPipe,
  ],
  templateUrl: './listing-swipeable-card.html',
  styleUrl: './listing-swipeable-card.scss',
})
export class ListingSwipeableCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly price = computed(() => listingPrice(this.listing()));
}
