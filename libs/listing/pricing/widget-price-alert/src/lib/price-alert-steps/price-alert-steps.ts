import { Component, input, output } from '@angular/core';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { FormFlow, FormValues } from '@marketplace/core/forms/util';
import { PriceAlertOptions } from '../price-alert-options';
import { PRICE_ALERT_QUESTIONS } from '../price-alert-questions';

/** One question at a time, and all answers once more before it is sent. */
@Component({
  selector: 'listing-price-alert-steps',
  imports: [FormFlowView],
  template: `<core-form-flow
    [flow]="flow"
    [submitLabel]="options().submit"
    (sent)="submitted.emit(flow.answers())"
  />`,
  styles: `
    :host {
      display: block;
      max-inline-size: 34rem;
    }
  `,
})
export class PriceAlertSteps {
  readonly options = input.required<PriceAlertOptions>();
  readonly submitted = output<FormValues>();

  protected readonly flow = new FormFlow(
    PRICE_ALERT_QUESTIONS.fields.map((field) => ({
      name: field.label,
      schema: { fields: [field] },
    })),
  );
}
