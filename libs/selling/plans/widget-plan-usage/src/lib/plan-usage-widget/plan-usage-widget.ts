import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PlansStore } from '@marketplace/selling/plans/data-access';
import { placesLeft } from '@marketplace/selling/plans/util';
import { PlanUsageOptions, readPlanUsageOptions } from '../plan-usage-options';

/** How much of the plan is taken by live listings. */
@Component({
  selector: 'selling-plan-usage-widget',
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
