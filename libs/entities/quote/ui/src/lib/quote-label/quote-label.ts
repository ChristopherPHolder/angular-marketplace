import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  QUOTE_STATUSES,
  Quote,
  quoteOption,
} from '@marketplace/entities/quote/model';

/** Where it stands, in a word and a color: requested, offered, accepted, declined, expired. */
@Component({
  selector: 'entity-quote-label',
  imports: [Badge, TextPipe],
  templateUrl: './quote-label.html',
  styleUrl: './quote-label.scss',
})
export class QuoteLabel {
  readonly quote = input.required<Quote>();

  protected readonly status = computed(() =>
    quoteOption(QUOTE_STATUSES, this.quote().status),
  );
}
