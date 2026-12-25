import { Component } from '@angular/core';
import { PlanColumns, PlanTable } from '@marketplace/core/catalog/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PlanComparisonOptions,
  readPlanComparisonOptions,
} from '../plan-comparison-options';

/** The offers side by side, with what each includes. */
@Component({
  selector: 'product-plan-comparison-widget',
  imports: [PlanColumns, PlanTable, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      @switch (design) {
        @case ('table') {
          <core-plan-table
            [label]="options.title"
            [plans]="options.plans"
            per="a month"
            action="Take this plan"
          />
        }
        @default {
          <core-plan-columns
            [plans]="options.plans"
            per="a month"
            action="Take this plan"
          />
        }
      }</ng-template
  ></core-widget-frame>`,
})
export class PlanComparisonWidget {
  private readonly widget = injectWidget<PlanComparisonOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readPlanComparisonOptions(this.widget.options);
}
