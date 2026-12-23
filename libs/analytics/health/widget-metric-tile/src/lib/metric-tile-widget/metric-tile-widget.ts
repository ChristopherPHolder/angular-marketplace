import { Component, computed, inject } from '@angular/core';
import { HealthStore } from '@marketplace/analytics/health/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MetricTileOptions,
  readMetricTileOptions,
} from '../metric-tile-options';

/** How many came, and how that changed. */
@Component({
  selector: 'analytics-metric-tile-widget',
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
