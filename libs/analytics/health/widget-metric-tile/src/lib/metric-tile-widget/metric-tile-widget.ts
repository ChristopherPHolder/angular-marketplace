import { Component, computed, inject } from '@angular/core';
import { HealthStore } from '@marketplace/analytics/health/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  MetricTileOptions,
  readMetricTileOptions,
} from '../metric-tile-options';

/** How many came, and how that changed. */
@Component({
  selector: 'analytics-metric-tile-widget',
  imports: [MetricTile, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="report"
      failure="We couldn’t count this"
      like="chart"
    >
      <ng-template>
        <core-metric-tile
          [label]="options.title"
          [report]="report.value()"
          [format]="format()"
        />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class MetricTileWidget {
  private readonly widget = injectWidget<MetricTileOptions>();
  private readonly store = inject(HealthStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readMetricTileOptions(this.widget.options);
  protected readonly report = this.store.report('visitors', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
}
