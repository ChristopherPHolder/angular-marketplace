import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  Listing,
  listingPrice,
  listingTitle,
} from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { Field } from '@marketplace/core/catalog/ui';
import { cardAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ListingPicture } from '../listing-picture/listing-picture';

/** The facts people compare, as a small table under a wide picture. */
@Component({
  selector: 'entity-listing-vehicle-card',
  imports: [
    CardLink,
    Field,
    Icon,
    ListingPicture,
    MarketLink,
    Opening,
    PriceLabel,
    TextPipe,
  ],
  templateUrl: './listing-vehicle-card.html',
  styleUrl: './listing-vehicle-card.scss',
})
export class ListingVehicleCard {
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
  protected readonly facts = computed(() => {
    const type = this.type();
    return type ? cardAttributes(type, this.listing().attributes, 6) : [];
  });
}
