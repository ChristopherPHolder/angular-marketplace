import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  QUOTE_STATUSES,
  Quote,
  nextQuoteStatuses,
} from '@marketplace/entities/quote/model';

/** Every status one quote can have, where it is now and what may come next. */
@Component({
  selector: 'entity-quote-flow',
  imports: [TextPipe],
  templateUrl: './quote-flow.html',
  styleUrl: './quote-flow.scss',
})
export class QuoteFlow {
  readonly quote = input.required<Quote>();

  protected readonly looking = linkedSignal(() => this.quote().status);
  protected readonly steps = computed(() => {
    const next = nextQuoteStatuses(this.quote());
    return QUOTE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.quote().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextQuoteStatuses({ ...this.quote(), status: this.looking() });
    return QUOTE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
