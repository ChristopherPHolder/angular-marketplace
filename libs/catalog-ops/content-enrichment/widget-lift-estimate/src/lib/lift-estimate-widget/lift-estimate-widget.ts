import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  LIFT_ESTIMATE_FIELDS,
  LIFT_ESTIMATE_OUTCOMES,
  workOutLiftEstimate,
} from '../lift-estimate-numbers';
import {
  LiftEstimateOptions,
  readLiftEstimateOptions,
} from '../lift-estimate-options';

/** Extra sales from completing descriptions. */
@Component({
  selector: 'catalog-ops-lift-estimate-widget',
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
export class LiftEstimateWidget {
  private readonly widget = injectWidget<LiftEstimateOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readLiftEstimateOptions(this.widget.options);
  protected readonly fields = LIFT_ESTIMATE_FIELDS;
  protected readonly outcomes = LIFT_ESTIMATE_OUTCOMES;
  protected readonly workOut = workOutLiftEstimate;
}
