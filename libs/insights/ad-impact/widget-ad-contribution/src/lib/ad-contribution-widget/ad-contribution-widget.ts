import { Component, inject } from '@angular/core';
import { NumberChart } from '@marketplace/core/reporting/ui';
import { rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  AD_IMPACT_METRICS,
  AdImpactStore,
} from '@marketplace/insights/ad-impact/data-access';
import {
  AdContributionOptions,
  readAdContributionOptions,
} from '../ad-contribution-options';

/** What came in because of ads, and what they cost. */
@Component({
  selector: 'insights-ad-contribution-widget',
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
export class AdContributionWidget {
  private readonly widget = injectWidget<AdContributionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AdImpactStore);
  protected readonly options = readAdContributionOptions(this.widget.options);
  protected readonly report = this.store.report(this.options.metric, () =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly metrics = AD_IMPACT_METRICS;
}
