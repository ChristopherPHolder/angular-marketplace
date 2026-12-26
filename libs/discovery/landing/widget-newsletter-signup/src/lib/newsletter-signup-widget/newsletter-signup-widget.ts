import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import {
  NewsletterSignupOptions,
  readNewsletterSignupOptions,
} from '../newsletter-signup-options';
import { NEWSLETTER_SIGNUP_QUESTIONS } from '../newsletter-signup-questions';

/** New things by e-mail, for people who want them. */
@Component({
  selector: 'discovery-newsletter-signup-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
    />
  `,
})
export class NewsletterSignupWidget {
  private readonly widget = injectWidget<NewsletterSignupOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LandingStore);
  protected readonly options = readNewsletterSignupOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('newsletter-signup', answers);
  protected readonly questions = NEWSLETTER_SIGNUP_QUESTIONS;
}
