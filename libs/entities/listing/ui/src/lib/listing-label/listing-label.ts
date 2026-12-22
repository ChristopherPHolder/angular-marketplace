import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-listing-label',
  imports: [Icon, MarketLink],
  templateUrl: './listing-label.html',
  styleUrl: './listing-label.scss',
})
export class ListingLabel {
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => listingTitle(this.listing()));
}
