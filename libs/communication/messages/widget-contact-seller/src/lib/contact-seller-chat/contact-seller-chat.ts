import { Component, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CONTACT_SELLER_QUESTIONS } from '../contact-seller-questions';

/** A first line from the seller’s side, and one field to answer. */
@Component({
  selector: 'communication-contact-seller-chat',
  imports: [SchemaForm, TextPipe],
  template: `<p class="bubble">
      {{ 'Hello! What would you like to know?' | text }}
    </p>
    <core-schema-form
      [schema]="questions"
      [submitLabel]="'Send' | text"
      [busy]="busy()"
      (submitted)="submitted.emit($event)"
    />`,
  styles: `
    .bubble {
      inline-size: fit-content;
      margin: 0 0 calc(var(--space) * 4);
      padding: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
    }
  `,
})
export class ContactSellerChat {
  readonly busy = input.required<boolean>();
  readonly submitted = output<FormValues>();

  protected readonly questions = CONTACT_SELLER_QUESTIONS;
}
