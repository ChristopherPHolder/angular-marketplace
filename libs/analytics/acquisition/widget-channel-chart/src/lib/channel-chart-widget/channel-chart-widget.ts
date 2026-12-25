import { Component, computed, inject } from '@angular/core';
import { AcquisitionStore } from '@marketplace/analytics/acquisition/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ChannelChartOptions,
  readChannelChartOptions,
} from '../channel-chart-options';

/** Where new visitors come from. */
@Component({
  selector: 'analytics-channel-chart-widget',
  imports: [BreakdownTable, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="parts"
      [heading]="label ? '' : options.title"
      [isEmpty]="!entries().length"
      empty="Nobody new yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t count this"
      like="list"
    >
      <ng-template>
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Channel"
          valueLabel="New visitors"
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
export class ChannelChartWidget {
  private readonly widget = injectWidget<ChannelChartOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AcquisitionStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readChannelChartOptions(this.widget.options);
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
