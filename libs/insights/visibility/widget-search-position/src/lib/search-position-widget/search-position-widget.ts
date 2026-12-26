import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import {
  SearchPositionOptions,
  readSearchPositionOptions,
} from '../search-position-options';

/** The place listings have in search results on average. First is best. */
@Component({
  selector: 'insights-search-position-widget',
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
