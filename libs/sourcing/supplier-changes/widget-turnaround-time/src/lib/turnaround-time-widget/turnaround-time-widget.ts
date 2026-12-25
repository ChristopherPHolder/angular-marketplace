import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TURNAROUND_TIME_FIELDS,
  TURNAROUND_TIME_OUTCOMES,
  workOutTurnaroundTime,
} from '../turnaround-time-numbers';
import {
  TurnaroundTimeOptions,
  readTurnaroundTimeOptions,
} from '../turnaround-time-options';

/** How long the queue takes at this pace. */
@Component({
  selector: 'sourcing-turnaround-time-widget',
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
export class TurnaroundTimeWidget {
  private readonly widget = injectWidget<TurnaroundTimeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTurnaroundTimeOptions(this.widget.options);
  protected readonly fields = TURNAROUND_TIME_FIELDS;
  protected readonly outcomes = TURNAROUND_TIME_OUTCOMES;
  protected readonly workOut = workOutTurnaroundTime;
}
