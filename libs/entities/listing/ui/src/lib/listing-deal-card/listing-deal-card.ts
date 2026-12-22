import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Countdown } from '@marketplace/design-system/countdown';
import { Meter } from '@marketplace/design-system/meter';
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
import { discountOf } from '@marketplace/entities/price/model';
import { ListingPicture } from '../listing-picture/listing-picture';

/** How much less it costs, how long and how many are left. */
@Component({
  selector: 'entity-listing-deal-card',
  imports: [
    CardLink,
    Countdown,
    ListingPicture,
    MarketLink,
    Meter,
    NumberPipe,
    Opening,
    PriceLabel,
    TextPipe,
  ],
  templateUrl: './listing-deal-card.html',
  styleUrl: './listing-deal-card.scss',
})
export class ListingDealCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly price = computed(() => listingPrice(this.listing()));
  protected readonly discount = computed(() => discountOf(this.price()));
}
