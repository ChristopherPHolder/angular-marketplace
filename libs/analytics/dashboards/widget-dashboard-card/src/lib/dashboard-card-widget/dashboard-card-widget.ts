import { Component, computed, inject } from '@angular/core';
import { DashboardsStore } from '@marketplace/analytics/dashboards/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  DashboardCardOptions,
  readDashboardCardOptions,
} from '../dashboard-card-options';

/** One number to keep an eye on. */
@Component({
  selector: 'analytics-dashboard-card-widget',
  imports: [ErrorMessage, LoadingState, MetricTile, TextPipe],
  template: `@if (report.hasValue()) {
      <core-metric-tile
        [label]="options.title"
        [report]="report.value()"
        [format]="format()"
      />
    } @else if (report.error()) {
      <core-error-message
        message="We couldn’t count this"
        (retry)="report.reload()"
      />
    } @else {
      <ds-loading-state like="chart" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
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
