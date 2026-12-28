import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';
import { PriceLabel } from '@marketplace/entities/price/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { Pointing } from '@marketplace/interactions/pointing-at-a-card';
import { Swiping } from '@marketplace/interactions/swiping-a-card';
import { ListingCardPicture } from '../listing-card-picture/listing-card-picture';

/** The picture is the card, with the name and the price written on it. */
@Component({
  selector: 'entity-listing-overlay-card',
  imports: [
    CardLink,
    ListingCardPicture,
    MarketLink,
    Opening,
    PriceLabel,
    SpeculativeLink,
  ],
  templateUrl: './listing-overlay-card.html',
  styleUrl: './listing-overlay-card.scss',
  hostDirectives: [
    Pointing,
    { directive: Swiping, inputs: ['interactionSwiping'] },
  ],
})
export class ListingOverlayCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly price = computed(() => listingPrice(this.listing()));
}
