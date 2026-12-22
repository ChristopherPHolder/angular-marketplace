import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Good to know, and where to go from here. */
@Component({
  selector: 'discovery-event-calendar-page-related-section',
  imports: [TextPipe],
  template: `<section>
    <h2>{{ 'Add your own' | text }}</h2>
    <p>
      {{
        'Anyone who sells here can announce an event. We look at each before it appears.'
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
export class EventCalendarPageRelatedSection {}
