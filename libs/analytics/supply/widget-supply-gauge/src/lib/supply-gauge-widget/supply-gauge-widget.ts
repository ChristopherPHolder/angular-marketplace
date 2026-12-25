import { Component, computed, inject } from '@angular/core';
import { SupplyStore } from '@marketplace/analytics/supply/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  SupplyGaugeOptions,
  readSupplyGaugeOptions,
} from '../supply-gauge-options';

/** How much new there is to buy. */
@Component({
  selector: 'analytics-supply-gauge-widget',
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
export class SupplyGaugeWidget {
  private readonly widget = injectWidget<SupplyGaugeOptions>();
  private readonly store = inject(SupplyStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readSupplyGaugeOptions(this.widget.options);
  protected readonly report = this.store.report('new-listings', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
}
