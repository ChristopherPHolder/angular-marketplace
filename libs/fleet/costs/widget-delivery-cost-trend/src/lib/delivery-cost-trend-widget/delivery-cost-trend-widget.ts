import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CostsStore } from '@marketplace/fleet/costs/data-access';
import {
  DeliveryCostTrendOptions,
  readDeliveryCostTrendOptions,
} from '../delivery-cost-trend-options';

/** What one delivery costs, over the last weeks. */
@Component({
  selector: 'fleet-delivery-cost-trend-widget',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  templateUrl: './delivery-cost-trend-widget.html',
  styles: `
    :host {
      display: block;
    }
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class DeliveryCostTrendWidget {
  private readonly widget = injectWidget<DeliveryCostTrendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CostsStore);
  protected readonly options = readDeliveryCostTrendOptions(
    this.widget.options,
  );
  protected readonly metrics = this.store.list(() => ({ pageSize: 1 }));
  private readonly dates = inject(Texts);
  protected readonly rows = computed(() =>
    (this.metrics.hasValue()
      ? (this.metrics.value()?.items[0]?.points ?? [])
      : []
    ).map(({ at, value }) => ({ label: this.dates.date(new Date(at)), value })),
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.rows().map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Cost', values: this.points().map(({ value }) => value) },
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
