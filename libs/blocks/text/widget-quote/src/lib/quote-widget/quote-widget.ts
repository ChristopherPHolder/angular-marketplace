import { Component } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import { QuoteLarge } from '../quote-large/quote-large';
import { QuoteOptions, readQuoteOptions } from '../quote-options';
import { QuoteWithPortrait } from '../quote-with-portrait/quote-with-portrait';

/** One sentence worth remembering, and who said it. */
@Component({
  selector: 'blocks-quote-widget',
  imports: [QuoteLarge, QuoteWithPortrait],
  template: `@switch (design) {
    @case ('with-portrait') {
      <blocks-quote-with-portrait [options]="options" />
    }
    @default {
      <blocks-quote-large [options]="options" />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class QuoteWidget {
  private readonly widget = injectWidget<QuoteOptions>();
  protected readonly design = this.widget.design ?? 'large';
  protected readonly options = readQuoteOptions(this.widget.options);
}
