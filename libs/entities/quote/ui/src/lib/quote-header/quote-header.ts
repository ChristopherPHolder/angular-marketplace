import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  QUOTE_KIND_OPTIONS,
  QUOTE_STATUSES,
  Quote,
  quoteOption,
  quoteTitle,
} from '@marketplace/entities/quote/model';

import { QuoteHighlight } from '../quote-highlight/quote-highlight';

/** The top of a page about one quote. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-quote-header',
  imports: [Badge, DatePipe, Icon, MoneyPipe, QuoteHighlight, TextPipe],
  templateUrl: './quote-header.html',
  styleUrl: './quote-header.scss',
})
export class QuoteHeader {
  readonly quote = input.required<Quote>();

  protected readonly title = computed(() => quoteTitle(this.quote()));
  protected readonly status = computed(() =>
    quoteOption(QUOTE_STATUSES, this.quote().status),
  );
  protected readonly kindOption = computed(() =>
    quoteOption(QUOTE_KIND_OPTIONS, this.quote().kind),
  );
}
