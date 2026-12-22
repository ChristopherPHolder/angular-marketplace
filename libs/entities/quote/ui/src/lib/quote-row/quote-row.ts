import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  QUOTE_KIND_OPTIONS,
  Quote,
  quoteOption,
} from '@marketplace/entities/quote/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuoteLabel } from '../quote-label/quote-label';
import { QuoteTitlePipe } from '../quote-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-quote-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    QuoteLabel,
    QuoteTitlePipe,
    TextPipe,
  ],
  templateUrl: './quote-row.html',
  styleUrl: './quote-row.scss',
})
export class QuoteRow {
  readonly quote = input.required<Quote>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    quoteOption(QUOTE_KIND_OPTIONS, this.quote().kind),
  );
}
