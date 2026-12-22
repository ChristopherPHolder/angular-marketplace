import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Quote, quoteTitle } from '@marketplace/entities/quote/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-quote-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './quote-tile.html',
  styleUrl: './quote-tile.scss',
})
export class QuoteTile {
  readonly quote = input.required<Quote>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => quoteTitle(this.quote()));
}
