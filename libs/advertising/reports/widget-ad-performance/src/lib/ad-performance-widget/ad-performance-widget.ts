import { Component, computed, inject } from '@angular/core';
import { ReportsStore } from '@marketplace/advertising/reports/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  AdPerformanceOptions,
  readAdPerformanceOptions,
} from '../ad-performance-options';

/** What the ads of a seller have brought in so far. */
@Component({
  selector: 'advertising-ad-performance-widget',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-stat-group divided>
      @for (figure of figures(); track figure.label) {
        <ds-stat
          [label]="figure.label | text"
          [value]="figure.value | number"
        />
      }
    </ds-stat-group>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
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
