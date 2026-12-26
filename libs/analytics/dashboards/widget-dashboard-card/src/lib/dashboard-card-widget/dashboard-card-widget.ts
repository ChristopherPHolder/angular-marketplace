import { Component, computed, inject } from '@angular/core';
import { DashboardsStore } from '@marketplace/analytics/dashboards/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  DashboardCardOptions,
  readDashboardCardOptions,
} from '../dashboard-card-options';

/** One number to keep an eye on. */
@Component({
  selector: 'analytics-dashboard-card-widget',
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
export class DashboardCardWidget {
  private readonly widget = injectWidget<DashboardCardOptions>();
  private readonly store = inject(DashboardsStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readDashboardCardOptions(this.widget.options);
  protected readonly report = this.store.report('revenue', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('money', this.market.configuration().currency),
  );
}
