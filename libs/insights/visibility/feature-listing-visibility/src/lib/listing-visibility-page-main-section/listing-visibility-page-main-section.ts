import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Metric } from '@marketplace/entities/metric/model';
import { MetricHighlight } from '@marketplace/entities/metric/ui';

/** What there is to know about this number. */
@Component({
  selector: 'insights-listing-visibility-page-main-section',
  imports: [MetricHighlight, TextPipe],
  template: `<entity-metric-highlight [metric]="metric()" />
    <section>
      <h2>{{ 'What it counts' | text }}</h2>
      <p>{{ metric().explanation }}</p>
    </section> `,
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
export class ListingVisibilityPageMainSection {
  readonly metric = input.required<Metric>();
}
