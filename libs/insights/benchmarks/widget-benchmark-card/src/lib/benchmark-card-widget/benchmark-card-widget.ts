import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BenchmarksStore } from '@marketplace/insights/benchmarks/data-access';
import {
  BenchmarkCardOptions,
  readBenchmarkCardOptions,
} from '../benchmark-card-options';

/**
 * A seller’s prices next to those of others like them. 100 is the usual price.
 */
@Component({
  selector: 'insights-benchmark-card-widget',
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
export class BenchmarkCardWidget {
  private readonly widget = injectWidget<BenchmarkCardOptions>();
  private readonly store = inject(BenchmarksStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readBenchmarkCardOptions(this.widget.options);
  protected readonly report = this.store.report('price-index', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
}
