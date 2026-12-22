import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  QUOTE_KIND_OPTIONS,
  Quote,
  quoteOption,
} from '@marketplace/entities/quote/model';

import { QuoteLabel } from '../quote-label/quote-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-quote-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, QuoteLabel, TextPipe],
  templateUrl: './quote-summary.html',
  styleUrl: './quote-summary.scss',
})
export class QuoteSummary {
  readonly quote = input.required<Quote>();

  protected readonly kindOption = computed(() =>
    quoteOption(QUOTE_KIND_OPTIONS, this.quote().kind),
  );
}
