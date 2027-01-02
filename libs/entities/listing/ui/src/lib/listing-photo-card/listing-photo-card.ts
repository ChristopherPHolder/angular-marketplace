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
import { cardAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Listing } from '@marketplace/entities/listing/model';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { Pointing } from '@marketplace/interactions/pointing-at-a-card';
import { Swiping } from '@marketplace/interactions/swiping-a-card';
import { ListingCardPicture } from '../listing-card-picture/listing-card-picture';
import { ListingPricePipe } from '../listing-price-pipe';

/** More than these don't fit on the one line they have. */
const MOST_FACTS = 3;

/** A large picture, and below it only its name, the price and one quiet line. */
@Component({
  selector: 'entity-listing-photo-card',
  imports: [
    CardLink,
    Field,
    ListingCardPicture,
    ListingPricePipe,
    MarketLink,
    Opening,
    SpeculativeLink,
  ],
  templateUrl: './listing-photo-card.html',
  styleUrl: './listing-photo-card.scss',
  hostDirectives: [
    Pointing,
    { directive: Swiping, inputs: ['interactionSwiping'] },
  ],
})
export class ListingPhotoCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  private readonly market = inject(MarketStore).configuration;
  protected readonly facts = computed(() => {
    const { attributes, type } = this.listing();
    const asked = this.market().catalog[type];
    return asked ? cardAttributes(asked, attributes, MOST_FACTS) : [];
  });
}
