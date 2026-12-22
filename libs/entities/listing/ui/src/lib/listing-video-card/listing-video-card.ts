import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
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
import { ListingPicture } from '../listing-picture/listing-picture';

/** Plays its video in place. Nothing is downloaded before somebody asks for it. */
@Component({
  selector: 'entity-listing-video-card',
  imports: [
    CardLink,
    Icon,
    ListingPicture,
    MarketLink,
    Opening,
    PriceLabel,
    TextPipe,
  ],
  templateUrl: './listing-video-card.html',
  styleUrl: './listing-video-card.scss',
})
export class ListingVideoCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  protected readonly price = computed(() => listingPrice(this.listing()));
  protected readonly isPlaying = linkedSignal<string, boolean>({
    source: () => this.listing().id,
    computation: () => false,
  });
}
