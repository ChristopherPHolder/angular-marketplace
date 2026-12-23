import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Market } from '@marketplace/entities/market/model';

/** What there is to know about this market. */
@Component({
  selector: 'cross-border-import-tax-return-page-story',
  imports: [TextPipe],
  template: `@if (tradingMarket().claim; as claim) {
    <section>
      <h2>{{ 'In one sentence' | text }}</h2>
      <p>{{ claim }}</p>
    </section>
  } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class ImportTaxReturnPageStory {
  readonly tradingMarket = input.required<Market>();
}
