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
  QUOTE_STATUSES,
  Quote,
  quoteOption,
  quoteTitle,
} from '@marketplace/entities/quote/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-quote-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, MoneyPipe, TextPipe],
  templateUrl: './quote-row.html',
  styleUrl: './quote-row.scss',
})
export class QuoteRow {
  readonly quote = input.required<Quote>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => quoteTitle(this.quote()));
  protected readonly status = computed(() =>
    quoteOption(QUOTE_STATUSES, this.quote().status),
  );
  protected readonly kindOption = computed(() =>
    quoteOption(QUOTE_KIND_OPTIONS, this.quote().kind),
  );
}
