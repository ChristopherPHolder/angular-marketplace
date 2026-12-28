import { Component, booleanAttribute, input, output } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Listing, LISTING_KIND } from '@marketplace/entities/listing/model';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { ListingPricePipe } from '../listing-price-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-listing-row',
  imports: [
    CardLink,
    DatePipe,
    Image,
    KindLabel,
    ListingPricePipe,
    MarketLink,
    NumberPipe,
    Opening,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './listing-row.html',
  styleUrl: './listing-row.scss',
})
export class ListingRow {
  protected readonly listingKind = LISTING_KIND;
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Only what it is, from whom, and the price. */
  readonly brief = input(false, { transform: booleanAttribute });
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();
}
