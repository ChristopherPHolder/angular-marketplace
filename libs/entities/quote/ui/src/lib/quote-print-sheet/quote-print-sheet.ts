import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';

import { QuoteLabel } from '../quote-label/quote-label';
import { QuoteTitlePipe } from '../quote-title-pipe';

/** One quote on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-quote-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    QuoteLabel,
    QuoteTitlePipe,
    TextPipe,
  ],
  templateUrl: './quote-print-sheet.html',
  styleUrl: './quote-print-sheet.scss',
})
export class QuotePrintSheet {
  readonly quote = input.required<Quote>();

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
