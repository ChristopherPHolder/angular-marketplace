import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';

/** Gone, but still useful: what it went for tells others what theirs is worth. */
@Component({
  selector: 'entity-listing-sold-card',
  imports: [CardLink, Image, MarketLink, MoneyPipe, Opening, TextPipe],
  templateUrl: './listing-sold-card.html',
  styleUrl: './listing-sold-card.scss',
})
export class ListingSoldCard {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
}
