import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PLAN_MARGIN_FIELDS,
  PLAN_MARGIN_OUTCOMES,
  workOutPlanMargin,
} from '../plan-margin-numbers';
import {
  PlanMarginOptions,
  readPlanMarginOptions,
} from '../plan-margin-options';

/** What a subscriber leaves each month. */
@Component({
  selector: 'recurring-plan-margin-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class PlanMarginWidget {
  private readonly widget = injectWidget<PlanMarginOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPlanMarginOptions(this.widget.options);
  protected readonly fields = PLAN_MARGIN_FIELDS;
  protected readonly outcomes = PLAN_MARGIN_OUTCOMES;
  protected readonly workOut = workOutPlanMargin;
}
