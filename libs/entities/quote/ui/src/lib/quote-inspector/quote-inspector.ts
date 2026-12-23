import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Quote } from '@marketplace/entities/quote/model';

import { QuoteDetailPanel } from '../quote-detail-panel/quote-detail-panel';
import { QuotePrintSheet } from '../quote-print-sheet/quote-print-sheet';
import { QuoteQuickEdit } from '../quote-quick-edit/quote-quick-edit';
import { QuoteActivity } from '../quote-activity/quote-activity';
import { QuoteFlow } from '../quote-flow/quote-flow';

/** More ways to look at one quote. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-quote-inspector',
  imports: [
    QuoteActivity,
    QuoteDetailPanel,
    QuoteFlow,
    QuotePrintSheet,
    QuoteQuickEdit,
    TextPipe,
  ],
  templateUrl: './quote-inspector.html',
  styleUrl: './quote-inspector.scss',
})
export class QuoteInspector {
  readonly quote = input.required<Quote>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Quote>>();

  protected readonly way = signal('');
}
