import { Component, computed, inject } from '@angular/core';
import { SearchQualityStore } from '@marketplace/analytics/search-quality/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ZeroResultRateOptions,
  readZeroResultRateOptions,
} from '../zero-result-rate-options';

/** How often people found nothing. */
@Component({
  selector: 'analytics-zero-result-rate-widget',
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
          lessIsBetter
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
export class ZeroResultRateWidget {
  private readonly widget = injectWidget<ZeroResultRateOptions>();
  private readonly store = inject(SearchQualityStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readZeroResultRateOptions(this.widget.options);
  protected readonly report = this.store.report('empty-searches', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
}
