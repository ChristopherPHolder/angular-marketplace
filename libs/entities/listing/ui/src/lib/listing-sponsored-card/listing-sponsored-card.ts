import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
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

/** Somebody paid for this place, and that is the first thing it says. */
@Component({
  selector: 'entity-listing-sponsored-card',
  imports: [
    Badge,
    CardLink,
    ListingCardPicture,
    MarketLink,
    Opening,
    PriceLabel,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './listing-sponsored-card.html',
  styleUrl: './listing-sponsored-card.scss',
  hostDirectives: [
    Pointing,
    { directive: Swiping, inputs: ['interactionSwiping'] },
  ],
})
export class ListingSponsoredCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly price = computed(() => listingPrice(this.listing()));
}
