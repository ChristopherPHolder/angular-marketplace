import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Card } from '@marketplace/design-system/card';
import { Metric } from '@marketplace/entities/metric/model';
import { MetricSummary } from '@marketplace/entities/metric/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'insights-listing-visibility-page-summary',
  imports: [Card, MetricSummary, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-metric-summary [metric]="metric()" />
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
  `,
})
export class ListingVisibilityPageSummary {
  readonly metric = input.required<Metric>();
}
