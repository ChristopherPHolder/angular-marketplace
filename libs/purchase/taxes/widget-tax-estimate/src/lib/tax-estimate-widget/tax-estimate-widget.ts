import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TAX_ESTIMATE_FIELDS,
  TAX_ESTIMATE_OUTCOMES,
  workOutTaxEstimate,
} from '../tax-estimate-numbers';
import {
  TaxEstimateOptions,
  readTaxEstimateOptions,
} from '../tax-estimate-options';

/** What of a price goes to the state. */
@Component({
  selector: 'purchase-tax-estimate-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
          hint="What you pay in the end stands in the checkout."
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class TaxEstimateWidget {
  private readonly widget = injectWidget<TaxEstimateOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTaxEstimateOptions(this.widget.options);
  protected readonly fields = TAX_ESTIMATE_FIELDS;
  protected readonly outcomes = TAX_ESTIMATE_OUTCOMES;
  protected readonly workOut = workOutTaxEstimate;
}
