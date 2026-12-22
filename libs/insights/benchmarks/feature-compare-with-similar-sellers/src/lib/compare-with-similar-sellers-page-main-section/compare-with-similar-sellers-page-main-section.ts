import { Component, computed, input } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricReport, daysIn } from '@marketplace/core/reporting/util';
import { Card } from '@marketplace/design-system/card';

/** The chosen number, day by day. */
@Component({
  selector: 'insights-compare-with-similar-sellers-page-main-section',
  imports: [Card, LineChart, TextPipe],
  template: `<ds-card>
    <h2>{{ label() | text }}</h2>
    <core-line-chart
      [label]="label() | text"
      [categories]="days()"
      [series]="series()"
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
export class CompareWithSimilarSellersPageMainSection {
  readonly label = input.required<string>();
  readonly report = input.required<MetricReport>();
  readonly format = input<Intl.NumberFormatOptions>({});

  protected readonly days = computed(() =>
    daysIn(this.report().range).map((day) => day.slice(5)),
  );
  protected readonly series = computed(() => [
    { name: this.label(), values: this.report().days },
  ]);
}
