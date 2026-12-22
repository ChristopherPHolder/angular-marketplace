import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Good to know, and where to go from here. */
@Component({
  selector: 'listing-price-guide-page-related-section',
  imports: [TextPipe],
  template: `<section>
      <h2>{{ 'How we compare' | text }}</h2>
      <p>
        {{
          'We look at what was really paid in the last ninety days, not at what was asked.'
            | text
        }}
      </p>
    </section>
    <section>
      <h2>{{ 'What moves a price' | text }}</h2>
      <p>
        {{
          'Age and condition first, then the season. Two owners more cost about five percent.'
            | text
        }}
      </p>
    </section> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
      margin-block-start: calc(var(--space) * 10);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 1);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
    p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class PriceGuidePageRelatedSection {}
