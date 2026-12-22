import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { QuoteOptions } from '../quote-options';

/** Nothing but the words, as large as there is room. */
@Component({
  selector: 'blocks-quote-large',
  imports: [TextPipe],
  template: `<figure>
    <blockquote>{{ options().quote | text }}</blockquote>
    @if (options().author) {
      <figcaption>
        <b>{{ options().author }}</b>
        @if (options().about) {
          <span>{{ options().about | text }}</span>
        }
      </figcaption>
    }
  </figure>`,
  styles: `
    figure {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: clamp(calc(var(--space) * 8), 8cqi, calc(var(--space) * 24))
        calc(var(--space) * 4);
      color: var(--color-text);
      text-align: center;
    }
    figure::before {
      inline-size: calc(var(--space) * 16);
      block-size: 3px;
      background: var(--color-primary);
      content: '';
    }
    blockquote {
      max-inline-size: 18ch;
      margin: 0;
      font: 600 clamp(2rem, 1rem + 6cqi, 5rem) / 1.08 var(--font-heading);
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    figcaption {
      display: grid;
      gap: calc(var(--space) * 0.5);
      font: 400 1rem / 1.4 var(--font-body);
    }
    figcaption b {
      font-weight: 600;
    }
    figcaption span {
      color: var(--color-text-muted);
    }
    figcaption {
      justify-items: center;
    }
  `,
})
export class QuoteLarge {
  readonly options = input.required<QuoteOptions>();
}
