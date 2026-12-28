import { Component, booleanAttribute, input, output } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Listing } from '@marketplace/entities/listing/model';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { ListingPricePipe } from '../listing-price-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-listing-tile',
  imports: [
    CardLink,
    Image,
    ListingPricePipe,
    MarketLink,
    Opening,
    SpeculativeLink,
  ],
  templateUrl: './listing-tile.html',
  styleUrl: './listing-tile.scss',
})
export class ListingTile {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();
}
