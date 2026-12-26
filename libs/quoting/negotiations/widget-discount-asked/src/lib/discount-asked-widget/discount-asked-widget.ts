import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  DISCOUNT_ASKED_FIELDS,
  DISCOUNT_ASKED_OUTCOMES,
  workOutDiscountAsked,
} from '../discount-asked-numbers';
import {
  DiscountAskedOptions,
  readDiscountAskedOptions,
} from '../discount-asked-options';

/** What is left of the price after the asked discount. */
@Component({
  selector: 'quoting-discount-asked-widget',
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
export class DiscountAskedWidget {
  private readonly widget = injectWidget<DiscountAskedOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readDiscountAskedOptions(this.widget.options);
  protected readonly fields = DISCOUNT_ASKED_FIELDS;
  protected readonly outcomes = DISCOUNT_ASKED_OUTCOMES;
  protected readonly workOut = workOutDiscountAsked;
}
