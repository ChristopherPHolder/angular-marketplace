import { Component, computed, inject } from '@angular/core';
import { ServiceQualityStore } from '@marketplace/analytics/service-quality/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ComplaintRateOptions,
  readComplaintRateOptions,
} from '../complaint-rate-options';

/** How many complaints came in. */
@Component({
  selector: 'analytics-complaint-rate-widget',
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
export class ComplaintRateWidget {
  private readonly widget = injectWidget<ComplaintRateOptions>();
  private readonly store = inject(ServiceQualityStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readComplaintRateOptions(this.widget.options);
  protected readonly report = this.store.report('claims', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
}
