import { Component, computed, inject, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FieldSchema,
  FormSchema,
  FormValues,
} from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import {
  SellerLetter,
  SellerLetters,
} from '@marketplace/listing/sellers/data-access';

const QUESTIONS: readonly FieldSchema[] = [
  {
    name: 'name',
    label: 'Your name',
    type: 'text',
    required: true,
    autocomplete: 'name',
  },
  {
    name: 'email',
    label: 'E-mail address',
    type: 'email',
    required: true,
    autocomplete: 'email',
  },
  { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
  { name: 'text', label: 'Your message', type: 'long-text', required: true },
];

/** What somebody without an account writes to the seller, and how to answer them. */
@Component({
  selector: 'listing-seller-card-letter-form',
  imports: [Alert, SchemaForm, TextPipe],
  template: `@if (isSent()) {
      <ds-alert tone="success">{{
        'Your message is on its way' | text
      }}</ds-alert>
    } @else {
      @if (work.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
      <core-schema-form
        [schema]="questions()"
        submitLabel="Send message"
        busyLabel="Sending…"
        [busy]="work.isBusy()"
        (submitted)="send($event)"
      />
    }`,
})
export class SellerCardLetterForm {
  private readonly letters = inject(SellerLetters);

  readonly sellerId = input.required<string>();
  readonly listingId = input<string>();
  /** The page with the privacy policy people accept first, if there is one. */
  readonly privacyAt = input('');

  protected readonly questions = computed((): FormSchema => {
    const path = this.privacyAt();
    const accepts: FieldSchema = {
      name: 'accepts',
      label: 'I accept the privacy policy',
      type: 'yes-no',
      required: true,
      readMore: { path, label: 'I accept the [privacy policy]' },
    };
    return { fields: path ? [...QUESTIONS, accepts] : QUESTIONS };
  });
  protected readonly isSent = signal(false);
  protected readonly work = new Attempt();

  protected async send(answers: FormValues): Promise<void> {
    const { name, email, phone, text } = answers as unknown as SellerLetter;
    const letter: SellerLetter = {
      name,
      email,
      text,
      phone: phone || undefined,
      listingId: this.listingId(),
    };
    this.isSent.set(
      await this.work.run(() => this.letters.send(this.sellerId(), letter)),
    );
  }
}
