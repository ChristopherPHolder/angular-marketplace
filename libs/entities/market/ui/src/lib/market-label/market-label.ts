import { Component, computed, input } from '@angular/core';

import { Avatar } from '@marketplace/design-system/avatar';
import { Market, marketTitle } from '@marketplace/entities/market/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small picture. */
@Component({
  selector: 'entity-market-label',
  imports: [Avatar, MarketLink],
  templateUrl: './market-label.html',
  styleUrl: './market-label.scss',
})
export class MarketLabel {
  readonly market = input.required<Market>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => marketTitle(this.market()));
}
