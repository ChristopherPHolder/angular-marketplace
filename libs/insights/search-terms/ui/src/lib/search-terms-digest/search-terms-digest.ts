import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Metric } from '@marketplace/entities/metric/model';
import { MetricTitlePipe } from '@marketplace/entities/metric/ui';

/** How many numbers there are, and which came last. Fits in a corner. */
@Component({
  selector: 'insights-search-terms-digest',
  imports: [MetricTitlePipe, NumberPipe, TextPipe],
  template: `<p class="total">
      <strong>{{ total() | number }}</strong>
      {{ 'numbers' | text }}
    </p>
    @if (newest().length) {
      <ul>
        @for (metric of newest(); track metric.id) {
          <li>{{ metric | metricTitle }}</li>
        }
      </ul>
    }`,
  styles: `
    .total {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      display: block;
      color: var(--color-text);
      font-family: var(--font-heading);
      font-size: 2rem;
      line-height: 1.1;
    }
    ul {
      display: grid;
      gap: var(--space);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class SearchTermsDigest {
  readonly total = input.required<number>();
  readonly newest = input<readonly Metric[]>([]);
}
