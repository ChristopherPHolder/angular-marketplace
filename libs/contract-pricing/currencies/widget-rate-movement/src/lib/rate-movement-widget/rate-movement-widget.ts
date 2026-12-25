import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  RATE_MOVEMENT_FIELDS,
  RATE_MOVEMENT_OUTCOMES,
  workOutRateMovement,
} from '../rate-movement-numbers';
import {
  RateMovementOptions,
  readRateMovementOptions,
} from '../rate-movement-options';

/** How a new exchange rate moves a price. */
@Component({
  selector: 'contract-pricing-rate-movement-widget',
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
export class RateMovementWidget {
  private readonly widget = injectWidget<RateMovementOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRateMovementOptions(this.widget.options);
  protected readonly fields = RATE_MOVEMENT_FIELDS;
  protected readonly outcomes = RATE_MOVEMENT_OUTCOMES;
  protected readonly workOut = workOutRateMovement;
}
