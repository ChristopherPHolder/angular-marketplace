import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  QUOTE_KIND_OPTIONS,
  QUOTE_STATUSES,
  Quote,
} from '@marketplace/entities/quote/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuoteTitlePipe } from '../quote-title-pipe';

/** Quotes in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-quote-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    QuoteTitlePipe,
    TextPipe,
  ],
  templateUrl: './quote-board.html',
  styleUrl: './quote-board.scss',
})
export class QuoteBoard {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    QUOTE_STATUSES.map((status) => {
      const all = this.quotes().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    }),
  );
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
}
