import { Component, input, output, signal } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { NewsletterSignupOptions } from '../newsletter-signup-options';
import { NEWSLETTER_SIGNUP_QUESTIONS } from '../newsletter-signup-questions';

/** A button, which opens the questions on top of the page. */
@Component({
  selector: 'discovery-newsletter-signup-compact',
  imports: [Button, Dialog, SchemaForm, TextPipe],
  template: `<button
      type="button"
      dsButton
      variant="secondary"
      (click)="isOpen.set(true)"
    >
      {{ options().title | text }}
    </button>
    <ds-dialog
      [heading]="options().title | text"
      [closeLabel]="'Close' | text"
      [(open)]="isOpen"
    >
      <p>{{ options().text | text }}</p>
      <core-schema-form
        [schema]="questions"
        [submitLabel]="options().submit"
        [busy]="busy()"
        (submitted)="submitted.emit($event)"
      />
    </ds-dialog>`,
  styles: `
    p {
      margin: 0 0 calc(var(--space) * 4);
    }
  `,
})
export class NewsletterSignupCompact {
  readonly options = input.required<NewsletterSignupOptions>();
  readonly busy = input.required<boolean>();
  readonly submitted = output<FormValues>();

  protected readonly questions = NEWSLETTER_SIGNUP_QUESTIONS;
  protected readonly isOpen = signal(false);
}
