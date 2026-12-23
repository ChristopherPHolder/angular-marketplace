import { Component, computed, inject } from '@angular/core';
import { SupplyStore } from '@marketplace/analytics/supply/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SupplyGaugeOptions,
  readSupplyGaugeOptions,
} from '../supply-gauge-options';

/** How much new there is to buy. */
@Component({
  selector: 'analytics-supply-gauge-widget',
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
