import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Quote, quoteTitle } from '@marketplace/entities/quote/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-quote-label',
  imports: [Icon, MarketLink],
  templateUrl: './quote-label.html',
  styleUrl: './quote-label.scss',
})
export class QuoteLabel {
  readonly quote = input.required<Quote>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => quoteTitle(this.quote()));
}
