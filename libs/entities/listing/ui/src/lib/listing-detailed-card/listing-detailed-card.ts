import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { CardAttributes } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import {
  Listing,
  LISTING_KIND,
  listingPrice,
} from '@marketplace/entities/listing/model';
import { PriceLabel } from '@marketplace/entities/price/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { Pointing } from '@marketplace/interactions/pointing-at-a-card';
import { Swiping } from '@marketplace/interactions/swiping-a-card';
import { ListingCardPicture } from '../listing-card-picture/listing-card-picture';

/** Everything somebody needs to decide without opening it. */
@Component({
  selector: 'entity-listing-detailed-card',
  imports: [
    Avatar,
    CardAttributes,
    CardLink,
    DatePipe,
    Icon,
    KindLabel,
    ListingCardPicture,
    MarketLink,
    NumberPipe,
    Opening,
    PriceLabel,
    Rating,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './listing-detailed-card.html',
  styleUrl: './listing-detailed-card.scss',
  hostDirectives: [
    Pointing,
    { directive: Swiping, inputs: ['interactionSwiping'] },
  ],
})
export class ListingDetailedCard {
  protected readonly listingKind = LISTING_KIND;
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
