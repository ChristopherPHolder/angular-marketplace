import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  PriceIndexOptions,
  readPriceIndexOptions,
} from '../price-index-options';

/** How prices in this market moved, for people who can wait. */
@Component({
  selector: 'discovery-price-index-widget',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <core-line-chart
      [label]="'Usual price' | text"
      [categories]="labels()"
      [series]="series()"
      [format]="{
        style: 'currency',
        currency: currency(),
        maximumFractionDigits: 0,
      }"
    />
    <ds-stat-group>
      @for (figure of figures(); track figure.name) {
        <ds-stat
          [label]="figure.name | text"
          [value]="
            figure.value
              | number
                : {
                    style: 'currency',
                    currency: currency(),
                    maximumFractionDigits: 0,
                  }
          "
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
export class PriceIndexWidget {
  private readonly widget = injectWidget<PriceIndexOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPriceIndexOptions(this.widget.options);
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.options.rows.map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Usual price', values: this.points().map(({ value }) => value) },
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
