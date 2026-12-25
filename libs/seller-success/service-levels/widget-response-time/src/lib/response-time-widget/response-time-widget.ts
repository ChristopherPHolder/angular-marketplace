import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  RESPONSE_TIME_FIELDS,
  RESPONSE_TIME_OUTCOMES,
  workOutResponseTime,
} from '../response-time-numbers';
import {
  ResponseTimeOptions,
  readResponseTimeOptions,
} from '../response-time-options';

/** What the answering time means for your level. */
@Component({
  selector: 'seller-success-response-time-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
          hint="Under a day counts as fast."
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class ResponseTimeWidget {
  private readonly widget = injectWidget<ResponseTimeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readResponseTimeOptions(this.widget.options);
  protected readonly fields = RESPONSE_TIME_FIELDS;
  protected readonly outcomes = RESPONSE_TIME_OUTCOMES;
  protected readonly workOut = workOutResponseTime;
}
