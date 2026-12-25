import { Component, computed, inject } from '@angular/core';
import { ReportsStore } from '@marketplace/advertising/reports/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  AdPerformanceOptions,
  readAdPerformanceOptions,
} from '../ad-performance-options';

/** What the ads of a seller have brought in so far. */
@Component({
  selector: 'advertising-ad-performance-widget',
  imports: [NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      <ds-stat-group divided>
        @for (figure of figures(); track figure.label) {
          <ds-stat
            [label]="figure.label | text"
            [value]="figure.value | number"
          />
        }</ds-stat-group></ng-template
  ></core-widget-frame>`,
})
export class AdPerformanceWidget {
  private readonly widget = injectWidget<AdPerformanceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReportsStore);
  private readonly campaigns = this.store.list(() => ({
    sort: '-startsAt',
    pageSize: 100,
  }));
  protected readonly options = readAdPerformanceOptions(this.widget.options);
  private readonly count1 = computed(() =>
    (this.campaigns.hasValue()
      ? (this.campaigns.value()?.items ?? [])
      : []
    ).reduce((sum, one) => sum + (one.impressions ?? 0), 0),
  );
  private readonly count2 = computed(() =>
    (this.campaigns.hasValue()
      ? (this.campaigns.value()?.items ?? [])
      : []
    ).reduce((sum, one) => sum + (one.clicks ?? 0), 0),
  );
  private readonly count3 = computed(() =>
    (this.campaigns.hasValue()
      ? (this.campaigns.value()?.items ?? [])
      : []
    ).reduce((sum, one) => sum + (one.sales ?? 0), 0),
  );
  protected readonly figures = computed((): readonly ChartSlice[] => [
    { label: 'Times seen', value: this.count1() ?? 0 },
    { label: 'Clicks', value: this.count2() ?? 0 },
    { label: 'Sales', value: this.count3() ?? 0 },
  ]);
}
