import { Component, computed, inject } from '@angular/core';
import { ResponsibilityStore } from '@marketplace/company-site/responsibility/data-access';
import { Goal } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ClimateProgressOptions,
  readClimateProgressOptions,
} from '../climate-progress-options';

/** How far the company is with the goal it set for the climate. */
@Component({
  selector: 'company-site-climate-progress-widget',
  imports: [Goal, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="metrics"
      [heading]="label ? '' : options.title"
      [isEmpty]="metrics.hasValue() && !metrics.value().items.length"
      empty="No goal is set yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the numbers"
      like="bar"
    >
      <ng-template>
        <core-goal
          [label]="options.title | text"
          [value]="value() ?? 0"
          [target]="options.target"
          reached="reached"
          open="to go"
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
export class ClimateProgressWidget {
  private readonly widget = injectWidget<ClimateProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ResponsibilityStore);
  protected readonly options = readClimateProgressOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({ pageSize: 1 }));
  protected readonly value = computed(() => {
    const metric = this.metrics.hasValue()
      ? this.metrics.value()?.items[0]
      : undefined;
    return metric && metric.value;
  });
}
