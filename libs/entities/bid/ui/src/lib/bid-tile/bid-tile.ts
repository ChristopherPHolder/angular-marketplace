import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Bid, bidTitle } from '@marketplace/entities/bid/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-bid-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './bid-tile.html',
  styleUrl: './bid-tile.scss',
})
export class BidTile {
  readonly bid = input.required<Bid>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => bidTitle(this.bid()));
}
