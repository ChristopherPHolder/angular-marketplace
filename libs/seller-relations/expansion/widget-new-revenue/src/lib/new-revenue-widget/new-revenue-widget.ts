import { Component, computed } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  NewRevenueOptions,
  readNewRevenueOptions,
} from '../new-revenue-options';

/** What sellers earn in their new markets. */
@Component({
  selector: 'seller-relations-new-revenue-widget',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <core-line-chart
      [label]="'Thousands of euro' | text"
      [categories]="labels()"
      [series]="series()"
      [format]="{ maximumFractionDigits: 1 }"
    />
    <ds-stat-group>
      @for (figure of figures(); track figure.name) {
        <ds-stat
          [label]="figure.name | text"
          [value]="figure.value | number: { maximumFractionDigits: 1 }"
          [changeNote]="figure.label"
        />
      }
    </ds-stat-group>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class NewRevenueWidget {
  private readonly widget = injectWidget<NewRevenueOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNewRevenueOptions(this.widget.options);
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.options.rows.map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    {
      name: 'Thousands of euro',
      values: this.points().map(({ value }) => value),
    },
  ]);
  protected readonly figures = computed(() => {
    const points = this.points().toSorted(
      (one, other) => one.value - other.value,
    );
    const [lowest] = points;
    const highest = points.at(-1);
    return lowest && highest && lowest.value !== highest.value
      ? [
          { name: 'Lowest', ...lowest },
          { name: 'Highest', ...highest },
        ]
      : [];
  });
}
