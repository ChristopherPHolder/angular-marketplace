import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  MARGIN_AT_RISK_FIELDS,
  MARGIN_AT_RISK_OUTCOMES,
  workOutMarginAtRisk,
} from '../margin-at-risk-numbers';
import {
  MarginAtRiskOptions,
  readMarginAtRiskOptions,
} from '../margin-at-risk-options';

/** What is left after costs. */
@Component({
  selector: 'contract-pricing-margin-at-risk-widget',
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
export class MarginAtRiskWidget {
  private readonly widget = injectWidget<MarginAtRiskOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readMarginAtRiskOptions(this.widget.options);
  protected readonly fields = MARGIN_AT_RISK_FIELDS;
  protected readonly outcomes = MARGIN_AT_RISK_OUTCOMES;
  protected readonly workOut = workOutMarginAtRisk;
}
