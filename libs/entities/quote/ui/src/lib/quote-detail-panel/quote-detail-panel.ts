import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';

import { QuoteTitlePipe } from '../quote-title-pipe';

/** Everything about one quote beside a list, in groups that fold. */
@Component({
  selector: 'entity-quote-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, QuoteTitlePipe, TextPipe],
  templateUrl: './quote-detail-panel.html',
  styleUrl: './quote-detail-panel.scss',
})
export class QuoteDetailPanel {
  readonly quote = input.required<Quote>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly QUOTE_KIND_OPTIONS = QUOTE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.quote().id);
    this.copied.set(true);
  }
}
