import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  LIST_TOTAL_FIELDS,
  LIST_TOTAL_OUTCOMES,
  workOutListTotal,
} from '../list-total-numbers';
import { ListTotalOptions, readListTotalOptions } from '../list-total-options';

/** A quick sum before the list is ordered. */
@Component({
  selector: 'procurement-list-total-widget',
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
export class ListTotalWidget {
  private readonly widget = injectWidget<ListTotalOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readListTotalOptions(this.widget.options);
  protected readonly fields = LIST_TOTAL_FIELDS;
  protected readonly outcomes = LIST_TOTAL_OUTCOMES;
  protected readonly workOut = workOutListTotal;
}
