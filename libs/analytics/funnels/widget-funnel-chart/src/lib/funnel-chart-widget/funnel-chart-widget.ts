import { Component, computed, inject } from '@angular/core';
import { FunnelsStore } from '@marketplace/analytics/funnels/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  FunnelChartOptions,
  readFunnelChartOptions,
} from '../funnel-chart-options';

/** How many reach each step. */
@Component({
  selector: 'analytics-funnel-chart-widget',
  imports: [BreakdownTable, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="parts"
      [heading]="label ? '' : options.title"
      [isEmpty]="!entries().length"
      empty="Nothing to count yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t count this"
      like="list"
    >
      <ng-template>
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Step"
          valueLabel="Started"
          [parts]="entries()"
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
export class FunnelChartWidget {
  private readonly widget = injectWidget<FunnelChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FunnelsStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readFunnelChartOptions(this.widget.options);
  protected readonly parts = this.store.parts(() =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    (this.parts.hasValue() ? (this.parts.value() ?? []) : [])
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count),
  );
}
