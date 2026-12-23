import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuoteTitlePipe } from '../quote-title-pipe';

/** Quotes in the order of valid until, month by month. */
@Component({
  selector: 'entity-quote-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    QuoteTitlePipe,
    TextPipe,
  ],
  templateUrl: './quote-timeline.html',
  styleUrl: './quote-timeline.scss',
})
export class QuoteTimeline {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.quotes()
      .filter((one) => one.validUntil)
      .sort((a, b) => (a.validUntil ?? '').localeCompare(b.validUntil ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Quote[]>();
    for (const one of dated) {
      const month = (one.validUntil ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly QUOTE_KIND_OPTIONS = QUOTE_KIND_OPTIONS;
}
