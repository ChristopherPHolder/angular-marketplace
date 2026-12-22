import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SummaryStore } from '@marketplace/insights/summary/data-access';
import {
  WhatChangedOptions,
  readWhatChangedOptions,
} from '../what-changed-options';

/** What came in lately, and whether that is more than before. */
@Component({
  selector: 'insights-what-changed-widget',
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
