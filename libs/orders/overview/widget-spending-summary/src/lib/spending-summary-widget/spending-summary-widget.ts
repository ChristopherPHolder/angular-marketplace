import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { OverviewStore } from '@marketplace/orders/overview/data-access';
import {
  SpendingSummaryOptions,
  readSpendingSummaryOptions,
} from '../spending-summary-options';
import { SpendingSummaryPoint } from '../spending-summary-point';

/** What somebody’s last orders cost, one after the other. */
@Component({
  selector: 'orders-spending-summary-widget',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  templateUrl: './spending-summary-widget.html',
  styles: `
    :host {
      display: block;
    }
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class SpendingSummaryWidget {
  private readonly widget = injectWidget<SpendingSummaryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OverviewStore);
  protected readonly options = readSpendingSummaryOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    pageSize: 12,
  }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  private readonly texts = inject(Texts);
  protected readonly rows = computed((): readonly SpendingSummaryPoint[] => {
    const orders = this.orders.hasValue()
      ? (this.orders.value()?.items ?? [])
      : [];
    return orders
      .map(({ placedAt, total }) => ({
        label: this.texts.date(placedAt),
        value: total.amount,
      }))
      .toReversed();
  });
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.rows().map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Total', values: this.points().map(({ value }) => value) },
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
