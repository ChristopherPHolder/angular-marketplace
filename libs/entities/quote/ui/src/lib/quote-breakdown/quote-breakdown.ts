import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  QUOTE_KIND_OPTIONS,
  QUOTE_STATUSES,
  Quote,
} from '@marketplace/entities/quote/model';

/** How many quotes there are of each kind and what they add up to. */
@Component({
  selector: 'entity-quote-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './quote-breakdown.html',
  styleUrl: './quote-breakdown.scss',
})
export class QuoteBreakdown {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? QUOTE_STATUSES : QUOTE_KIND_OPTIONS;
    const all = this.quotes();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.quotes().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
}
