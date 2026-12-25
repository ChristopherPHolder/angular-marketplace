import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PlansStore } from '@marketplace/selling/plans/data-access';
import { placesLeft } from '@marketplace/selling/plans/util';
import { PlanUsageOptions, readPlanUsageOptions } from '../plan-usage-options';

/** How much of the plan is taken by live listings. */
@Component({
  selector: 'selling-plan-usage-widget',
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
export class PlanUsageWidget {
  private readonly widget = injectWidget<PlanUsageOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlansStore);
  private readonly live = this.store.listings(() => ({
    filters: { status: 'live' },
    pageSize: 1,
  }));
  protected readonly options = readPlanUsageOptions(this.widget.options);
  private readonly count1 = computed(() =>
    this.live.hasValue() ? (this.live.value()?.total ?? 0) : 0,
  );
  private readonly count2 = computed(() =>
    placesLeft(this.live.hasValue() ? (this.live.value()?.total ?? 0) : 0),
  );
  protected readonly figures = computed((): readonly ChartSlice[] => [
    { label: 'Live listings', value: this.count1() ?? 0 },
    { label: 'Places left', value: this.count2() ?? 0 },
  ]);
}
