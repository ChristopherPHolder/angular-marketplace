import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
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

/** Who does it, how good they are and what an hour costs. */
@Component({
  selector: 'entity-listing-service-card',
  imports: [
    Avatar,
    CardLink,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    Opening,
    Rating,
    TextPipe,
  ],
  templateUrl: './listing-service-card.html',
  styleUrl: './listing-service-card.scss',
})
export class ListingServiceCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly per = computed(() =>
    listingOption(LISTING_PER_OPTIONS, this.listing().per),
  );
}
