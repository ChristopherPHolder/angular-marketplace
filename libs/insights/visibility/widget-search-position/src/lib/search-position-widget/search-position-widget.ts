import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import {
  SearchPositionOptions,
  readSearchPositionOptions,
} from '../search-position-options';

/** The place listings have in search results on average. First is best. */
@Component({
  selector: 'insights-search-position-widget',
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
export class SearchPositionWidget {
  private readonly widget = injectWidget<SearchPositionOptions>();
  private readonly store = inject(VisibilityStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readSearchPositionOptions(this.widget.options);
  protected readonly report = this.store.report('position', () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
}
