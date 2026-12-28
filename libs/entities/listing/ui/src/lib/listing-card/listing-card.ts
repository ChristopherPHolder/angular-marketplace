import { Component, booleanAttribute, input, output } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Listing, LISTING_KIND } from '@marketplace/entities/listing/model';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { Pointing } from '@marketplace/interactions/pointing-at-a-card';
import { Swiping } from '@marketplace/interactions/swiping-a-card';
import { ListingCardPicture } from '../listing-card-picture/listing-card-picture';
import { ListingHighlight } from '../listing-highlight/listing-highlight';

/** Listing for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-listing-card',
  imports: [
    Card,
    CardLink,
    KindLabel,
    ListingCardPicture,
    ListingHighlight,
    MarketLink,
    Opening,
    SpeculativeLink,
  ],
  templateUrl: './listing-card.html',
  styleUrl: './listing-card.scss',
  hostDirectives: [
    Pointing,
    { directive: Swiping, inputs: ['interactionSwiping'] },
  ],
})
export class ListingCard {
  protected readonly listingKind = LISTING_KIND;
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();
}
