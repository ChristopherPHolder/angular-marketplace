import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Bid, bidTitle } from '@marketplace/entities/bid/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-bid-label',
  imports: [Icon, MarketLink],
  templateUrl: './bid-label.html',
  styleUrl: './bid-label.scss',
})
export class BidLabel {
  readonly bid = input.required<Bid>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => bidTitle(this.bid()));
}
