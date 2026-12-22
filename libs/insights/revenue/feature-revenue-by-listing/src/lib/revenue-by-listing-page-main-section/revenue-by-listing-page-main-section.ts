import { Component, computed, input } from '@angular/core';
import { HorizontalBarChart } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownPart, MetricReport } from '@marketplace/core/reporting/util';
import { Card } from '@marketplace/design-system/card';

/** Where most of it is, split by listing. */
@Component({
  selector: 'insights-revenue-by-listing-page-main-section',
  imports: [Card, HorizontalBarChart, TextPipe],
  template: `<ds-card>
    <h2>{{ label() | text }}</h2>
    <core-horizontal-bar-chart
      [label]="label() | text"
      [values]="slices()"
      [format]="format()"
    />
    <p>
      {{
        '{count} days, compared with as many before'
          | text: { count: report().days.length }
      }}
    </p>
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
    p {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class RevenueByListingPageMainSection {
  readonly label = input.required<string>();
  readonly report = input.required<MetricReport>();
  readonly format = input<Intl.NumberFormatOptions>({});
  readonly parts = input.required<readonly BreakdownPart[]>();

  protected readonly slices = computed(() =>
    [...this.parts()].sort((a, b) => b.value - a.value).slice(0, 8),
  );
}
