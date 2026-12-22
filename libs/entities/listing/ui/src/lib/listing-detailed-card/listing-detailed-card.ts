import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import {
  LISTING_STATUSES,
  Listing,
  listingOption,
  listingPrice,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { CardAttributes } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ListingPicture } from '../listing-picture/listing-picture';

/** Everything somebody needs to decide without opening it. */
@Component({
  selector: 'entity-listing-detailed-card',
  imports: [
    Avatar,
    Badge,
    CardAttributes,
    CardLink,
    DatePipe,
    Icon,
    ListingPicture,
    MarketLink,
    NumberPipe,
    Opening,
    PriceLabel,
    Rating,
    TextPipe,
  ],
  templateUrl: './listing-detailed-card.html',
  styleUrl: './listing-detailed-card.scss',
})
export class ListingDetailedCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly price = computed(() => listingPrice(this.listing()));
  private readonly market = inject(MarketStore);
  /** Unknown when the market no longer sells this type. */
  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );
  protected readonly status = computed(() =>
    listingOption(LISTING_STATUSES, this.listing().status),
  );
}
