import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  QUOTE_STATUSES,
  Quote,
  quoteOption,
  quoteTitle,
} from '@marketplace/entities/quote/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuoteHighlight } from '../quote-highlight/quote-highlight';

/** Quote for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-quote-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    QuoteHighlight,
    TextPipe,
  ],
  templateUrl: './quote-card.html',
  styleUrl: './quote-card.scss',
})
export class QuoteCard {
  readonly quote = input.required<Quote>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => quoteTitle(this.quote()));
  protected readonly status = computed(() =>
    quoteOption(QUOTE_STATUSES, this.quote().status),
  );
}
