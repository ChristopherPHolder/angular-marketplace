import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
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
