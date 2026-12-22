import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';

/** Its price on a map, pointing at where it is. The name is there for people who hear the map. */
@Component({
  selector: 'entity-listing-map-pin',
  imports: [CardLink, MarketLink, MoneyPipe, Opening],
  templateUrl: './listing-map-pin.html',
  styleUrl: './listing-map-pin.scss',
  host: { '[class.selected]': 'selected()' },
})
export class ListingMapPin {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  protected readonly title = computed(() => listingTitle(this.listing()));
  /** The one whose details show right now. */
  readonly selected = input(false, { transform: booleanAttribute });
}
