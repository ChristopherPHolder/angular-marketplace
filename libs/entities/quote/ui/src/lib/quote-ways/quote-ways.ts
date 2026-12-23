import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Quote } from '@marketplace/entities/quote/model';

import { QuoteBoard } from '../quote-board/quote-board';
import { QuoteMonth } from '../quote-month/quote-month';
import { QuoteTimeline } from '../quote-timeline/quote-timeline';
import { QuoteComparison } from '../quote-comparison/quote-comparison';
import { QuoteBreakdown } from '../quote-breakdown/quote-breakdown';
import { QuoteFigures } from '../quote-figures/quote-figures';
import { QuoteListSheet } from '../quote-list-sheet/quote-list-sheet';
import { QuoteBulk } from '../quote-bulk/quote-bulk';

/** The quotes of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-quote-ways',
  imports: [
    QuoteBoard,
    QuoteBreakdown,
    QuoteBulk,
    QuoteComparison,
    QuoteFigures,
    QuoteListSheet,
    QuoteMonth,
    QuoteTimeline,
    TextPipe,
  ],
  templateUrl: './quote-ways.html',
  styleUrl: './quote-ways.scss',
})
export class QuoteWays {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Quote['status'];
  }>();

  protected readonly way = signal('list');
}
