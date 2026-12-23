import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';

import { QuoteTitlePipe } from '../quote-title-pipe';

/** All quotes as one table for paper, with sums below. */
@Component({
  selector: 'entity-quote-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, QuoteTitlePipe, TextPipe],
  templateUrl: './quote-list-sheet.html',
  styleUrl: './quote-list-sheet.scss',
})
export class QuoteListSheet {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.quotes();
    return {
      total: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      monthly: all.reduce(
        (total, one) => total + (one.monthly?.amount ?? 0),
        0,
      ),
      months: all.reduce((total, one) => total + (one.months ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.quotes().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly QUOTE_KIND_OPTIONS = QUOTE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
