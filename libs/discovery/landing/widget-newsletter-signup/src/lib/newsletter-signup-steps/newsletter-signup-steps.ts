import { Component, input, output } from '@angular/core';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { FormFlow, FormValues } from '@marketplace/core/forms/util';
import { NewsletterSignupOptions } from '../newsletter-signup-options';
import { NEWSLETTER_SIGNUP_QUESTIONS } from '../newsletter-signup-questions';

/** One question at a time, and all answers once more before it is sent. */
@Component({
  selector: 'discovery-newsletter-signup-steps',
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
export class NewsletterSignupSteps {
  readonly options = input.required<NewsletterSignupOptions>();
  readonly submitted = output<FormValues>();

  protected readonly flow = new FormFlow(
    NEWSLETTER_SIGNUP_QUESTIONS.fields.map((field) => ({
      name: field.label,
      schema: { fields: [field] },
    })),
  );
}
