import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Rating } from '@marketplace/design-system/rating';
import {
  LISTING_PER_OPTIONS,
  Listing,
  listingOption,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { CardAttributes } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ListingPicture } from '../listing-picture/listing-picture';

/** What it costs per night or month, and what a guest wants to know first. */
@Component({
  selector: 'entity-listing-rental-card',
  imports: [
    CardAttributes,
    CardLink,
    ListingPicture,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    Opening,
    Rating,
    TextPipe,
  ],
  templateUrl: './listing-rental-card.html',
  styleUrl: './listing-rental-card.scss',
})
export class ListingRentalCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  private readonly market = inject(MarketStore);
  /** Unknown when the market no longer sells this type. */
  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );
  protected readonly per = computed(() =>
    listingOption(LISTING_PER_OPTIONS, this.listing().per),
  );
}
