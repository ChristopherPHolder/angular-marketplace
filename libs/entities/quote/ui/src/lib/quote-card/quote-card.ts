import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Quote } from '@marketplace/entities/quote/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuoteHighlight } from '../quote-highlight/quote-highlight';
import { QuoteLabel } from '../quote-label/quote-label';
import { QuoteTitlePipe } from '../quote-title-pipe';

/** Quote for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-quote-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    QuoteHighlight,
    QuoteLabel,
    QuoteTitlePipe,
    TextPipe,
  ],
  templateUrl: './quote-card.html',
  styleUrl: './quote-card.scss',
})
export class QuoteCard {
  readonly quote = input.required<Quote>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
