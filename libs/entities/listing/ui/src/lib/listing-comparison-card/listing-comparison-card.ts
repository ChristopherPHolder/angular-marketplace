import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { Field } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';
import { PriceLabel } from '@marketplace/entities/price/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { ListingPicture } from '../listing-picture/listing-picture';

/** A column of a comparison: the same facts in the same order as its neighbors, also when one is missing. */
@Component({
  selector: 'entity-listing-comparison-card',
  imports: [
    CardLink,
    Field,
    ListingPicture,
    MarketLink,
    Opening,
    PriceLabel,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './listing-comparison-card.html',
  styleUrl: './listing-comparison-card.scss',
})
export class ListingComparisonCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly price = computed(() => listingPrice(this.listing()));
  private readonly market = inject(MarketStore);
  /** Unknown when the market no longer sells this type. */
  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );
}
