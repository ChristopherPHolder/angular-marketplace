import { Component, input, output } from '@angular/core';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { FormFlow, FormValues } from '@marketplace/core/forms/util';
import { AskAQuestionOptions } from '../ask-a-question-options';
import { ASK_AQUESTION_QUESTIONS } from '../ask-a-question-questions';

/** One question at a time, and all answers once more before it is sent. */
@Component({
  selector: 'listing-ask-a-question-steps',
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
export class AskAQuestionSteps {
  readonly options = input.required<AskAQuestionOptions>();
  readonly submitted = output<FormValues>();

  protected readonly flow = new FormFlow(
    ASK_AQUESTION_QUESTIONS.fields.map((field) => ({
      name: field.label,
      schema: { fields: [field] },
    })),
  );
}
