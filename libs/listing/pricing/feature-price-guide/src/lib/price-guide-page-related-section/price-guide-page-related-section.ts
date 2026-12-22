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
    nav {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 3);
    }
    a {
      display: grid;
      align-content: start;
      gap: var(--space);
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      color: inherit;
      text-decoration: none;
    }
    a span {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    a:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
    @media (hover: hover) {
      a:hover {
        border-color: var(--color-primary);
      }
    }
  `,
})
export class PriceGuidePageRelatedSection {}
