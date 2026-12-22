import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Quote } from '@marketplace/entities/quote/model';

/** What people look for in a quote. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-quote-highlight',
  imports: [Icon, MoneyPipe, TextPipe],
  templateUrl: './quote-highlight.html',
  styleUrl: './quote-highlight.scss',
})
export class QuoteHighlight {
  readonly quote = input.required<Quote>();
}
