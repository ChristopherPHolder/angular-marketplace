import { Component, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Leave a number, and the seller calls back. */
@Component({
  selector: 'communication-contact-seller-phone-number',
  imports: [SchemaForm, TextPipe],
  template: `<p>
      {{ 'Rather talk? Leave your number and the seller calls you.' | text }}
    </p>
    <core-schema-form
      [schema]="phoneQuestions"
      [submitLabel]="'Ask for a call' | text"
      [busy]="busy()"
      (submitted)="submitted.emit($event)"
    />`,
})
export class ContactSellerPhoneNumber {
  readonly busy = input.required<boolean>();
  readonly submitted = output<FormValues>();

  protected readonly phoneQuestions: FormSchema = {
    fields: [
      {
        name: 'phone',
        label: 'Your phone number',
        type: 'text',
        required: true,
      },
    ],
  };
}
