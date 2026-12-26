import { Component } from '@angular/core';
import { PlanColumns, PlanTable } from '@marketplace/core/catalog/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HireOrBuyOptions, readHireOrBuyOptions } from '../hire-or-buy-options';

/** What it costs to hire it, beside what it costs to own it. */
@Component({
  selector: 'product-hire-or-buy-widget',
  imports: [PlanColumns, PlanTable, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      @switch (design) {
        @case ('table') {
          <core-plan-table
            [label]="options.title"
            [plans]="options.plans"
            per="in total"
            action="Go on like this"
          />
        }
        @default {
          <core-plan-columns
            [plans]="options.plans"
            per="in total"
            action="Go on like this"
          />
        }
      }</ng-template
  ></core-widget-frame>`,
})
export class HireOrBuyWidget {
  private readonly widget = injectWidget<HireOrBuyOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readHireOrBuyOptions(this.widget.options);
}
