import { Component, computed, inject } from '@angular/core';
import { SearchQualityStore } from '@marketplace/analytics/search-quality/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ZeroResultRateOptions,
  readZeroResultRateOptions,
} from '../zero-result-rate-options';

/** How often people found nothing. */
@Component({
  selector: 'analytics-zero-result-rate-widget',
  imports: [ErrorMessage, LoadingState, MetricTile, TextPipe],
  template: `@if (report.hasValue()) {
      <core-metric-tile
        [label]="options.title"
        [report]="report.value()"
        [format]="format()"
        lessIsBetter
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
