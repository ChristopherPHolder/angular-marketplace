import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { QuoteOptions } from '../quote-options';

/** Who said it beside their words, for the voice of a founder or an expert. */
@Component({
  selector: 'blocks-quote-with-portrait',
  imports: [TextPipe],
  templateUrl: './quote-with-portrait.html',
  styleUrl: './quote-with-portrait.scss',
})
export class QuoteWithPortrait {
  readonly options = input.required<QuoteOptions>();
}
