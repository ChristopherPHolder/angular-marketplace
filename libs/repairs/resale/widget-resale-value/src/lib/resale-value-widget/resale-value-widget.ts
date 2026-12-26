import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  RESALE_VALUE_FIELDS,
  RESALE_VALUE_OUTCOMES,
  workOutResaleValue,
} from '../resale-value-numbers';
import {
  ResaleValueOptions,
  readResaleValueOptions,
} from '../resale-value-options';

/** What a repaired item can bring, after what it cost. */
@Component({
  selector: 'repairs-resale-value-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
          hint="When nothing is left, recycling is the better way."
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class ResaleValueWidget {
  private readonly widget = injectWidget<ResaleValueOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readResaleValueOptions(this.widget.options);
  protected readonly fields = RESALE_VALUE_FIELDS;
  protected readonly outcomes = RESALE_VALUE_OUTCOMES;
  protected readonly workOut = workOutResaleValue;
}
