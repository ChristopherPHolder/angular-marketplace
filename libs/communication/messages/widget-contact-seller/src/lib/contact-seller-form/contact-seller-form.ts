import { Component, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ContactSellerOptions } from '../contact-seller-options';
import { CONTACT_SELLER_QUESTIONS } from '../contact-seller-questions';

/** What it is for on one side, the questions on the other. */
@Component({
  selector: 'communication-contact-seller-form',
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
export class ContactSellerForm {
  readonly options = input.required<ContactSellerOptions>();
  readonly busy = input.required<boolean>();
  readonly submitted = output<FormValues>();

  protected readonly questions = CONTACT_SELLER_QUESTIONS;
}
