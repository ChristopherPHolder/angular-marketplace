import { Component, inject } from '@angular/core';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ENGAGEMENT_METRICS,
  EngagementStore,
} from '@marketplace/insights/engagement/data-access';
import {
  FavouritesTrendOptions,
  readFavouritesTrendOptions,
} from '../favourites-trend-options';

/** What people do besides looking: saving, asking and sharing. */
@Component({
  selector: 'insights-favourites-trend-widget',
  imports: [NumberChart],
  template: `
    <core-number-chart
      [report]="report"
      [metrics]="metrics"
      [name]="options.metric"
      [heading]="label ? '' : options.title"
    />
  `,
})
export class FavouritesTrendWidget {
  private readonly widget = injectWidget<FavouritesTrendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EngagementStore);
  protected readonly options = readFavouritesTrendOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = ENGAGEMENT_METRICS;
}
