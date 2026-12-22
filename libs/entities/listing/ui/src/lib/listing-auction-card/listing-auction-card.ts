import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Countdown } from '@marketplace/design-system/countdown';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';

import { ListingPicture } from '../listing-picture/listing-picture';

/** What the highest bid is, how many there are and how long it still takes. */
@Component({
  selector: 'entity-listing-auction-card',
  imports: [
    CardLink,
    Countdown,
    ListingPicture,
    MarketLink,
    MoneyPipe,
    Opening,
    TextPipe,
  ],
  templateUrl: './listing-auction-card.html',
  styleUrl: './listing-auction-card.scss',
})
export class ListingAuctionCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
}
