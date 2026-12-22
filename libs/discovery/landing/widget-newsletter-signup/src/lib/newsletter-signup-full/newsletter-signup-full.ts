import { Component, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { NewsletterSignupOptions } from '../newsletter-signup-options';
import { NEWSLETTER_SIGNUP_QUESTIONS } from '../newsletter-signup-questions';

/** What it is for on one side, the questions on the other. */
@Component({
  selector: 'discovery-newsletter-signup-full',
  imports: [SchemaForm, TextPipe],
  template: `<p>{{ options().text | text }}</p>
    <core-schema-form
      [schema]="questions"
      [submitLabel]="options().submit"
      [busy]="busy()"
      (submitted)="submitted.emit($event)"
    />`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    @container (width >= 44rem) {
      :host {
        grid-template-columns: 2fr 3fr;
      }
    }
  `,
})
export class NewsletterSignupFull {
  readonly options = input.required<NewsletterSignupOptions>();
  readonly busy = input.required<boolean>();
  readonly submitted = output<FormValues>();

  protected readonly questions = NEWSLETTER_SIGNUP_QUESTIONS;
}
