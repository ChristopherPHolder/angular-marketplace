import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SummaryStore } from '@marketplace/insights/summary/data-access';
import {
  WhatChangedOptions,
  readWhatChangedOptions,
} from '../what-changed-options';

/** What came in lately, and whether that is more than before. */
@Component({
  selector: 'insights-what-changed-widget',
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
export class WhatChangedWidget {
  private readonly widget = injectWidget<WhatChangedOptions>();
  private readonly store = inject(SummaryStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readWhatChangedOptions(this.widget.options);
  protected readonly report = this.store.report('revenue', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('money', this.market.configuration().currency),
  );
}
